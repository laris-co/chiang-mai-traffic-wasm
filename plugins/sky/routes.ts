// Where a flight comes from and where it goes, by its call sign. An aircraft does not send that, so it is looked up in the
// standing data of Virtual Radar Server: a list its users keep, one CSV file for each airline, renewed every night. A flight
// number that has moved to another route is wrong there until somebody corrects it, so ask progress() too: when the aircraft
// is not where that route would have it, better show no route than a wrong one.
//
//   await route("THA102")                { call, stops: [Bangkok, Chiang Mai], source }, or null when it is not on the list
//   progress(stops, lat, lon, track)     { leg: [0, 1], done: 0.4, from_km, to_km }, or null when no leg fits the aircraft
//
// Data: https://github.com/vradarserver/standing-data, public domain (CC0 1.0); routes/schema-01/README.md there explains the files
const DATA = "https://raw.githubusercontent.com/vradarserver/standing-data/main/", SOURCE = "Virtual Radar Server standing data (CC0 1.0)";
const DAY = 864e5, REST = 6e5, MOST = 500;   // REST: how long nothing is asked after a failure; MOST: questions a day for all files together, so that nobody can make this server ask for every call sign there could be

export type Stop = { icao: string, iata: string, name: string, city: string, th: string, country: string, lat: number, lon: number };
type Page = { text: string | null, until: number, asking?: Promise<string | null> };
const pages = new Map<string, Page>(); let rest = 0, day = 0, asked = 0;

// A file of the source, null when there is none. It is asked for once and kept for a day; whoever comes meanwhile waits for the
// same answer. When the source fails, the copy of yesterday stays in use and the next visitors get their answer without waiting.
async function file(name: string) {
  const now = Date.now(); let p = pages.get(name);
  if (p?.asking) return p.asking;
  if (now - day >= DAY) { day = now; asked = 0; }
  if ((p && now < p.until) || now < rest || asked >= MOST) return p?.text ?? null;
  if (!p) pages.set(name, p = { text: null, until: 0 });
  asked++; p.asking = ask(name, p);
  try { return await p.asking; } finally { p.asking = undefined; }
}

async function ask(name: string, p: Page) {
  let wait = REST;
  try {
    const r = await fetch(DATA + name, { headers: { "user-agent": "route-relay/1.0" }, signal: AbortSignal.timeout(3000) }), text = r.ok ? await r.text() : null;
    if (r.status !== 404 && !/^\uFEFF?(Callsign|Code),/.test(text ?? "")) { wait = Math.max(REST, Number(r.headers.get("retry-after")) * 1000 || 0); throw new Error("this is no list"); }   // an error, or the login page of some network
    p.text = text; p.until = Date.now() + DAY;
  } catch { rest = Date.now() + wait; }
  return p.text;
}

// The cells of the line that starts with this key. New columns may come, but only after the ones there are now
const row = (csv: string | null, key: string) => {
  const line = csv?.match(new RegExp(`^${key},.*`, "m"))?.[0];
  return line ? [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => m[1]?.replaceAll('""', '"') ?? m[2]) : null;
};

// Wrong in the source on 27 December 2026 (compared with ourairports.com): it has Nan in Fiji, Sukhothai 26 km and Nakhon Phanom 11 km off, and Hambantota in Thailand
const MENDED: Record<string, Partial<Stop>> = { VTCN: { lat: 18.8079, lon: 100.783 }, VTPO: { lat: 17.238, lon: 99.8182 }, VTUW: { lat: 17.3838, lon: 104.643 }, VCRI: { country: "LK" } };

async function stop(code: string): Promise<Stop | null> {
  const r = /^[A-Z0-9]{3,4}$/.test(code) ? row(await file(`airports/schema-01/${code[0]}/${code.slice(0, 2)}.csv`), code) : null;
  return r && { icao: r[2], iata: r[3], name: r[1], city: r[4], th: THAI[r[3]] ?? "", country: r[5], lat: Number(r[6]), lon: Number(r[7]), ...MENDED[code] };
}

export async function route(call: string): Promise<null | { call: string, stops: Stop[], source: string }> {
  try {
    const sent = String(call ?? "").trim().toUpperCase(), [, line, number] = sent.match(/^([A-Z]{3})0*(\d{1,4}|\d{1,3}[A-Z]|\d{1,2}[A-Z]{2})$/) ?? [];   // THA0102 is on the list as THA102
    if (!number) return null;   // a private aircraft: its registration
    const name = `routes/schema-01/${line[0]}/${line}-`, csv = (await file(name + "all.csv")) ?? (await file(name + number[0] + ".csv"));   // an airline with more than 10,000 flights has a file for each first digit
    const stops = await Promise.all((row(csv, line + number)?.[4] ?? "").split("-").map(stop));
    return stops.length > 1 && stops.every((s) => s !== null) ? { call: sent, stops, source: SOURCE } : null;
  } catch { return null; }
}

type Place = { lat: number, lon: number };
const RAD = Math.PI / 180;
const km = (a: Place, b: Place) => 12742 * Math.asin(Math.min(1, Math.hypot(Math.sin(((b.lat - a.lat) * RAD) / 2), Math.sqrt(Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD)) * Math.sin(((b.lon - a.lon) * RAD) / 2))));
const course = (a: Place, b: Place) => { const w = (b.lon - a.lon) * RAD, p = a.lat * RAD, q = b.lat * RAD; return Math.atan2(Math.sin(w) * Math.cos(q), Math.cos(p) * Math.sin(q) - Math.sin(p) * Math.cos(q) * Math.cos(w)) / RAD; };

// Which leg an aircraft is on: the way over the place where it is may be at most 25 % + 120 km longer than the leg itself (airways
// bend, storms are flown around), and away from both airports it must point towards the end of the leg. When more than one leg
// fits (Bangkok - Kathmandu - Bangkok), the one with the least detour, in km, and turn to its end, in degrees, is taken.
export function progress(stops: Place[], lat: number, lon: number, track: number): null | { leg: [number, number], done: number, from_km: number, to_km: number } {
  const here = { lat, lon }; let best = null, least = Infinity;
  for (let i = 1; i < (stops?.length ?? 0); i++) {
    const whole = km(stops[i - 1], stops[i]), from_km = km(stops[i - 1], here), to_km = km(here, stops[i]), more = from_km + to_km - whole;
    const turn = Number.isFinite(track) ? Math.abs(((((track - course(here, stops[i])) % 360) + 540) % 360) - 180) : 0;   // not every aircraft sends its track
    if (!(whole > 1 && more <= whole * 0.25 + 120) || (Math.min(from_km, to_km) > 60 && turn > 100)) continue;   // put so that a missing number fits nowhere
    if (more + turn < least) { least = more + turn; best = { leg: [i - 1, i] as [number, number], done: from_km / (from_km + to_km), from_km, to_km }; }
  }
  return best;
}

// The usual Thai names of the cities, by the IATA code of the airport, as Thai Airways writes them where it flies there. In brackets:
// which airport, in cities that have more than one. A place that is missing here has its name in English only.
export const THAI: Record<string, string> = {
  BKK: "กรุงเทพฯ (สุวรรณภูมิ)", DMK: "กรุงเทพฯ (ดอนเมือง)", CNX: "เชียงใหม่", CEI: "เชียงราย", HGN: "แม่ฮ่องสอน", LPT: "ลำปาง", NNT: "น่าน", PRH: "แพร่", PHS: "พิษณุโลก", THS: "สุโขทัย", MAQ: "แม่สอด", UTH: "อุดรธานี", KKC: "ขอนแก่น", UBP: "อุบลราชธานี", BFV: "บุรีรัมย์", ROI: "ร้อยเอ็ด", SNO: "สกลนคร", KOP: "นครพนม", LOE: "เลย",
  UTP: "พัทยา (อู่ตะเภา)", TDX: "ตราด", HHQ: "หัวหิน", CJM: "ชุมพร", UNN: "ระนอง", URT: "สุราษฎร์ธานี", USM: "เกาะสมุย", HKT: "ภูเก็ต", KBV: "กระบี่", NST: "นครศรีธรรมราช", TST: "ตรัง", HDY: "หาดใหญ่", NAW: "นราธิวาส", BTZ: "เบตง",
  VTE: "เวียงจันทน์", LPQ: "หลวงพระบาง", PKZ: "ปากเซ", ZVK: "สะหวันนะเขต", XKH: "เชียงขวาง", LXG: "หลวงน้ำทา", ODY: "อุดมไซ", BOR: "บ่อแก้ว", PNH: "พนมเปญ", KTI: "พนมเปญ", SAI: "เสียมราฐ", REP: "เสียมราฐ", KOS: "สีหนุวิลล์", HAN: "ฮานอย", SGN: "โฮจิมินห์ซิตี้", DAD: "ดานัง", CXR: "ญาจาง", DLI: "ดาลัด", PQC: "ฟูก๊วก", HPH: "ไฮฟอง", HUI: "เว้", VCA: "เกิ่นเทอ",
  RGN: "ย่างกุ้ง", MDL: "มัณฑะเลย์", NYT: "เนปยีดอ", HEH: "เฮโฮ", NYU: "พุกาม", THL: "ท่าขี้เหล็ก", KET: "เชียงตุง", MOG: "เมืองสาด", LSH: "ล่าเสี้ยว", LIW: "ลอยก่อ", MYT: "มิตจีนา", AKY: "ซิตตเว", MNU: "เมาะลำเลิง", TVY: "ทวาย", MGZ: "มะริด", KAW: "เกาะสอง",
  KUL: "กัวลาลัมเปอร์", SZB: "กัวลาลัมเปอร์ (ซูบัง)", PEN: "ปีนัง", LGK: "ลังกาวี", IPH: "อีโปห์", JHB: "ยะโฮร์บาห์รู", BKI: "โกตากินาบาลู", KCH: "กูชิง", SIN: "สิงคโปร์", XSP: "สิงคโปร์ (เซเลตาร์)", BWN: "บันดาร์เสรีเบกาวัน", CGK: "จาการ์ตา", DPS: "บาหลี", SUB: "สุราบายา", KNO: "เมดาน", MES: "เมดาน", BTH: "บาตัม", MNL: "มะนิลา", CRK: "คลาร์ก", CEB: "เซบู", DVO: "ดาเวา", ILO: "อิโลอิโล",
  HKG: "ฮ่องกง", MFM: "มาเก๊า", TPE: "ไทเป", RMQ: "ไถจง", KHH: "เกาสง", PEK: "ปักกิ่ง", PKX: "ปักกิ่ง (ต้าซิง)", PVG: "เซี่ยงไฮ้", SHA: "เซี่ยงไฮ้ (หงเฉียว)", CAN: "กว่างโจว", SZX: "เซินเจิ้น", KMG: "คุนหมิง", JHG: "สิบสองปันนา", LJG: "ลี่เจียง", DLU: "ต้าหลี่", TFU: "เฉิงตู", CTU: "เฉิงตู (ซวงหลิว)", CKG: "ฉงชิ่ง", KWE: "กุ้ยหยาง", NNG: "หนานหนิง", KWL: "กุ้ยหลิน", HAK: "ไหโข่ว", SYX: "ซานย่า",
  SWA: "ซัวเถา", XMN: "เซี่ยเหมิน", JJN: "เฉวียนโจว", FOC: "ฝูโจว", WNZ: "เวินโจว", NGB: "หนิงโป", HGH: "หางโจว", WUX: "อู๋ซี", CZX: "ฉางโจว", NTG: "หนานทง", YTY: "หยางโจว", NKG: "หนานจิง", HFE: "เหอเฝย์", TXN: "หวงซาน", XUZ: "สวีโจว", KHN: "หนานชาง", CSX: "ฉางซา", DYG: "จางเจียเจี้ย", WUH: "อู่ฮั่น", EHU: "เอ้อโจว", YIH: "อี๋ชาง", CGO: "เจิ้งโจว", LYA: "ลั่วหยาง", XIY: "ซีอาน",
  TNA: "จี่หนาน", TAO: "ชิงเต่า", YNT: "เยียนไถ", TSN: "เทียนจิน", SJW: "ฉือเจียจวง", TYN: "ไท่หยวน", HET: "ฮูฮอต", DSN: "ออร์ดอส", DLC: "ต้าเหลียน", SHE: "เสิ่นหยาง", CGQ: "ฉางชุน", HRB: "ฮาร์บิน", LHW: "หลานโจว", INC: "อิ๋นชวน", XNN: "ซีหนิง", URC: "อุรุมชี", UBN: "อูลานบาตอร์", ULN: "อูลานบาตอร์",
  ICN: "โซล", PUS: "ปูซาน", TAE: "แทกู", CJU: "เชจู", CJJ: "ชองจู", MWX: "มูอัน", NRT: "โตเกียว (นาริตะ)", HND: "โตเกียว (ฮาเนดะ)", KIX: "โอซากา", NGO: "นาโกยา", FUK: "ฟุกุโอกะ", CTS: "ซัปโปโร", OKA: "โอกินาวา", SDJ: "เซนได", HIJ: "ฮิโรชิมา",
  DEL: "นิวเดลี", BOM: "มุมไบ", NMI: "มุมไบ (นาวีมุมไบ)", CCU: "โกลกาตา", MAA: "เจนไน", BLR: "เบงกาลูรู", HYD: "ไฮเดอราบาด", COK: "โกจิ", AMD: "อาห์เมดาบัด", PNQ: "ปูเน่", STV: "สุรัต", JAI: "ชัยปุระ", LKO: "ลัคเนา", ATQ: "อมฤตสระ", VNS: "พาราณสี", GAY: "คยา", GAU: "กูวาฮาติ", IXB: "บักโดกรา", BBI: "ภุพเนศวร", VTZ: "วิศาขาปัตนัม", TRZ: "ติรุจิรัปปัลลิ", IXZ: "พอร์ตแบลร์",
  CMB: "โคลัมโบ", HRI: "ฮัมบันโตตา", MLE: "มาเล", DAC: "ธากา", CGP: "จิตตะกอง", KTM: "กาฐมาณฑุ", BWA: "ลุมพินี", PBH: "พาโร", ISB: "อิสลามาบัด", LHE: "ลาฮอร์", KHI: "การาจี", ALA: "อัลมาตี", NQZ: "อัสตานา", CIT: "ชิมเคนต์", TAS: "ทาชเคนต์", BSZ: "บิชเคก", ASB: "อาชกาบัต", GYD: "บากู",
  DXB: "ดูไบ", DWC: "ดูไบ (อัลมักตูม)", AUH: "อาบูดาบี", SHJ: "ชาร์จาห์", DOH: "โดฮา", BAH: "บาห์เรน", KWI: "คูเวต", MCT: "มัสกัต", RUH: "ริยาด", JED: "เจดดาห์", DMM: "ดัมมาม", IKA: "เตหะราน", AMM: "อัมมาน", TLV: "เทลอาวีฟ", IST: "อิสตันบูล", ISL: "อิสตันบูล (อาตาเติร์ก)", CAI: "ไคโร", ADD: "แอดดิสอาบาบา", NBO: "ไนโรบี", JNB: "โจฮันเนสเบิร์ก", MRU: "มอริเชียส", RUN: "เรอูนียง", TNR: "อันตานานาริโว",
  SVO: "มอสโก (เชเรเมเตียโว)", DME: "มอสโก (โดโมเดโดโว)", VKO: "มอสโก (วนูโคโว)", ZIA: "มอสโก (จูคอฟสกี)", LED: "เซนต์ปีเตอร์สเบิร์ก", KZN: "คาซาน", GOJ: "นิจนีนอฟโกรอด", KUF: "ซามารา", UFA: "อูฟา", PEE: "เปียร์ม", SVX: "เยคาเตรินบุร์ก", CEK: "เชเลียบินสค์", TJM: "ตูย์เมน", SGC: "ซูร์กุต", OMS: "ออมสค์", OVB: "โนโวซีบีสค์", BAX: "บาร์นาอุล", TOF: "ตอมสค์",
  KEJ: "เคเมโรโว", NOZ: "โนโวคุซเนตสค์", KJA: "ครัสโนยาสค์", IKT: "อีร์คุตสค์", UUD: "อูลาน-อูเด", HTA: "ชิตา", BQS: "บลาโกเวชเชนสค์", KHV: "คาบารอฟสค์", VVO: "วลาดิวอสต็อก", RVI: "รอสตอฟ-นา-โดนู", KRR: "คราสโนดาร์", AER: "โซชี", KBP: "เคียฟ",
  LHR: "ลอนดอน (ฮีทโธรว์)", LGW: "ลอนดอน (แกตวิก)", MAN: "แมนเชสเตอร์", EMA: "อีสต์มิดแลนด์ส", CDG: "ปารีส", AMS: "อัมสเตอร์ดัม", BRU: "บรัสเซลส์", LGG: "ลีแยฌ", LUX: "ลักเซมเบิร์ก", FRA: "แฟรงก์เฟิร์ต", MUC: "มิวนิก", CGN: "โคโลญ", LEJ: "ไลพ์ซิก", DUS: "ดึสเซลดอร์ฟ", BER: "เบอร์ลิน", ZRH: "ซูริก", GVA: "เจนีวา", VIE: "เวียนนา", FCO: "โรม", MXP: "มิลาน", MAD: "มาดริด", BCN: "บาร์เซโลนา", ATH: "เอเธนส์",
  CPH: "โคเปนเฮเกน", ARN: "สตอกโฮล์ม", GOT: "โกเธนเบิร์ก", MMX: "มัลเมอ", OSL: "ออสโล", HEL: "เฮลซิงกิ", OUL: "โอวลุ", TLL: "ทาลลินน์", VNO: "วิลนีอุส", WAW: "วอร์ซอ", KTW: "คาโตวีตเซ", POZ: "พอซนาน", WRO: "วรอตสวัฟ", PRG: "ปราก", BUD: "บูดาเปสต์", OTP: "บูคาเรสต์", VAR: "วาร์นา",
  SYD: "ซิดนีย์", MEL: "เมลเบิร์น", PER: "เพิร์ท", BNE: "บริสเบน", AKL: "โอ๊คแลนด์", CHC: "ไครสต์เชิร์ช", GUM: "กวม", ROR: "ปาเลา", LAX: "ลอสแอนเจลิส", SFO: "ซานฟรานซิสโก", SEA: "ซีแอตเทิล", ANC: "แองเคอเรจ", YVR: "แวนคูเวอร์", YYZ: "โทรอนโต", ORD: "ชิคาโก", JFK: "นิวยอร์ก", EWR: "นิวยอร์ก (นวร์ก)", CVG: "ซินซินแนติ", IND: "อินเดียแนโพลิส", MEM: "เมมฟิส", SDF: "ลุยวิลล์",
};
