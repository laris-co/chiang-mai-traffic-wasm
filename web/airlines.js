// Which airline a call sign belongs to: its first three letters are the airline's ICAO code. [the two characters of its flight
// numbers (IATA), its name in Thai or as it writes itself, other words people look for]. Airlines seen over the north of
// Thailand; one that is missing is still found by its call sign.
export const AIRLINES = {
  THA: ["TG", "การบินไทย", "Thai Airways"], AIQ: ["FD", "ไทยแอร์เอเชีย", "Thai AirAsia"], TVJ: ["VZ", "ไทยเวียตเจ็ท", "Thai Vietjet"], TLM: ["SL", "ไทยไลอ้อนแอร์", "Thai Lion Air"],
  NOK: ["DD", "นกแอร์", "Nok Air"], BKP: ["PG", "บางกอกแอร์เวย์ส", "Bangkok Airways"], TAX: ["XJ", "ไทยแอร์เอเชีย เอ็กซ์", "Thai AirAsia X"], KMI: ["8K", "เค-ไมล์แอร์", "K-Mile Air"],
  MMA: ["8M", "Myanmar Airways International", "เมียนมา"], UBA: ["UB", "Myanmar National Airlines", "เมียนมา"], LAO: ["QV", "การบินลาว", "Lao Airlines"], KHV: ["K6", "Air Cambodia", "กัมพูชา"],
  HVN: ["VN", "Vietnam Airlines", "เวียดนาม"], VJC: ["VJ", "VietJet Air", "เวียตเจ็ท"], SIA: ["SQ", "Singapore Airlines", "สิงคโปร์"], TGW: ["TR", "Scoot", "สกู๊ต"], MAS: ["MH", "Malaysia Airlines", "มาเลเซีย"],
  AXM: ["AK", "AirAsia", "แอร์เอเชีย"], XAX: ["D7", "AirAsia X", "แอร์เอเชีย"], GIA: ["GA", "Garuda Indonesia", "การูดา"], CPA: ["CX", "Cathay Pacific", "คาเธ่ย์"], HKE: ["UO", "HK Express", "ฮ่องกง"],
  CES: ["MU", "China Eastern", "จีน"], CSN: ["CZ", "China Southern", "จีน"], CCA: ["CA", "Air China", "จีน"], CHH: ["HU", "Hainan Airlines", "จีน"], CQH: ["9C", "Spring Airlines", "จีน"], CSC: ["3U", "Sichuan Airlines", "จีน"], LKE: ["8L", "Lucky Air", "จีน"], DKH: ["HO", "Juneyao Air", "จีน"], CXA: ["MF", "Xiamen Air", "จีน"],
  CAL: ["CI", "China Airlines", "ไต้หวัน"], EVA: ["BR", "EVA Air", "อีวีเอ"], SJX: ["JX", "Starlux", "ไต้หวัน"], KAL: ["KE", "Korean Air", "เกาหลี"], AAR: ["OZ", "Asiana", "เกาหลี"], JJA: ["7C", "Jeju Air", "เกาหลี"], JNA: ["LJ", "Jin Air", "เกาหลี"], TWB: ["TW", "T'way Air", "เกาหลี"],
  JAL: ["JL", "Japan Airlines", "ญี่ปุ่น"], ANA: ["NH", "All Nippon Airways", "ญี่ปุ่น"], AIC: ["AI", "Air India", "อินเดีย"], IGO: ["6E", "IndiGo", "อินเดีย"], AXB: ["IX", "Air India Express", "อินเดีย"], BBC: ["BG", "Biman Bangladesh", "บังกลาเทศ"], DRK: ["KB", "Druk Air", "ภูฏาน"], RNA: ["RA", "Nepal Airlines", "เนปาล"],
  UAE: ["EK", "Emirates", "เอมิเรตส์"], QTR: ["QR", "Qatar Airways", "กาตาร์"], ETD: ["EY", "Etihad", "เอทิฮัด"], THY: ["TK", "Turkish Airlines", "ตุรกี"], AFR: ["AF", "Air France", "ฝรั่งเศส"], KLM: ["KL", "KLM", "เนเธอร์แลนด์"], DLH: ["LH", "Lufthansa", "เยอรมนี"], BAW: ["BA", "British Airways", "อังกฤษ"], VIR: ["VS", "Virgin Atlantic", "อังกฤษ"], SWR: ["LX", "Swiss", "สวิส"], AUA: ["OS", "Austrian", "ออสเตรีย"], FIN: ["AY", "Finnair", "ฟินแลนด์"], AFL: ["SU", "Aeroflot", "รัสเซีย"], QFA: ["QF", "Qantas", "ออสเตรเลีย"],
  VSV: ["DV", "SCAT Airlines", "คาซัคสถาน"], KZR: ["KC", "Air Astana", "คาซัคสถาน"], FDX: ["FX", "FedEx", "คาร์โก้"], UPS: ["5X", "UPS", "คาร์โก้"], CLX: ["CV", "Cargolux", "คาร์โก้"], DHK: ["D0", "DHL Air", "คาร์โก้"], BOX: ["3S", "AeroLogic", "คาร์โก้"], RTAF: ["", "กองทัพอากาศไทย", "RTAF"],
};
export const airlineOf = (call) => AIRLINES[call.slice(0, 4)] || AIRLINES[call.slice(0, 3)] || null;
