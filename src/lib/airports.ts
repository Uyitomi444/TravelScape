// ─── Airport records ──────────────────────────────────────────────────────────
export interface Airport {
  iata: string;
  name: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
}

export const AIRPORTS: Record<string, Airport> = {
  // ── North America ────────────────────────────────────────────────────────────
  JFK: { iata:"JFK", name:"John F. Kennedy International",        city:"New York",       country:"USA",          lat:40.6413, lng:-73.7781 },
  EWR: { iata:"EWR", name:"Newark Liberty International",          city:"New York",       country:"USA",          lat:40.6895, lng:-74.1745 },
  LGA: { iata:"LGA", name:"LaGuardia Airport",                     city:"New York",       country:"USA",          lat:40.7772, lng:-73.8726 },
  BOS: { iata:"BOS", name:"Logan International",                   city:"Boston",         country:"USA",          lat:42.3656, lng:-71.0096 },
  ORD: { iata:"ORD", name:"O'Hare International",                  city:"Chicago",        country:"USA",          lat:41.9742, lng:-87.9073 },
  MDW: { iata:"MDW", name:"Midway International",                  city:"Chicago",        country:"USA",          lat:41.7868, lng:-87.7522 },
  LAX: { iata:"LAX", name:"Los Angeles International",             city:"Los Angeles",    country:"USA",          lat:33.9416, lng:-118.4085 },
  SFO: { iata:"SFO", name:"San Francisco International",           city:"San Francisco",  country:"USA",          lat:37.6213, lng:-122.3790 },
  SEA: { iata:"SEA", name:"Seattle-Tacoma International",          city:"Seattle",        country:"USA",          lat:47.4502, lng:-122.3088 },
  LAS: { iata:"LAS", name:"Harry Reid International",              city:"Las Vegas",      country:"USA",          lat:36.0840, lng:-115.1537 },
  PHX: { iata:"PHX", name:"Phoenix Sky Harbor",                    city:"Phoenix",        country:"USA",          lat:33.4373, lng:-112.0078 },
  DEN: { iata:"DEN", name:"Denver International",                  city:"Denver",         country:"USA",          lat:39.8561, lng:-104.6737 },
  DFW: { iata:"DFW", name:"Dallas/Fort Worth International",       city:"Dallas",         country:"USA",          lat:32.8998, lng:-97.0403 },
  IAH: { iata:"IAH", name:"George Bush Intercontinental",          city:"Houston",        country:"USA",          lat:29.9902, lng:-95.3368 },
  MIA: { iata:"MIA", name:"Miami International",                   city:"Miami",          country:"USA",          lat:25.7959, lng:-80.2870 },
  ATL: { iata:"ATL", name:"Hartsfield-Jackson International",      city:"Atlanta",        country:"USA",          lat:33.6407, lng:-84.4277 },
  MSP: { iata:"MSP", name:"Minneapolis-Saint Paul International",  city:"Minneapolis",    country:"USA",          lat:44.8848, lng:-93.2223 },
  DTW: { iata:"DTW", name:"Detroit Metropolitan",                  city:"Detroit",        country:"USA",          lat:42.2162, lng:-83.3554 },
  IAD: { iata:"IAD", name:"Washington Dulles International",       city:"Washington DC",  country:"USA",          lat:38.9531, lng:-77.4565 },
  DCA: { iata:"DCA", name:"Ronald Reagan Washington National",     city:"Washington DC",  country:"USA",          lat:38.8521, lng:-77.0377 },
  YYZ: { iata:"YYZ", name:"Toronto Pearson International",         city:"Toronto",        country:"Canada",       lat:43.6777, lng:-79.6248 },
  YVR: { iata:"YVR", name:"Vancouver International",               city:"Vancouver",      country:"Canada",       lat:49.1947, lng:-123.1792 },
  YUL: { iata:"YUL", name:"Montréal-Trudeau International",        city:"Montreal",       country:"Canada",       lat:45.4706, lng:-73.7408 },
  MEX: { iata:"MEX", name:"Benito Juárez International",           city:"Mexico City",    country:"Mexico",       lat:19.4363, lng:-99.0721 },
  CUN: { iata:"CUN", name:"Cancún International",                  city:"Cancún",         country:"Mexico",       lat:21.0365, lng:-86.8771 },
  // ── South America ────────────────────────────────────────────────────────────
  GRU: { iata:"GRU", name:"São Paulo/Guarulhos International",     city:"São Paulo",      country:"Brazil",       lat:-23.4356, lng:-46.4731 },
  GIG: { iata:"GIG", name:"Rio de Janeiro/Galeão International",   city:"Rio de Janeiro", country:"Brazil",       lat:-22.8100, lng:-43.2506 },
  EZE: { iata:"EZE", name:"Ministro Pistarini International",      city:"Buenos Aires",   country:"Argentina",    lat:-34.8222, lng:-58.5358 },
  BOG: { iata:"BOG", name:"El Dorado International",               city:"Bogotá",         country:"Colombia",     lat:4.7016,  lng:-74.1469 },
  LIM: { iata:"LIM", name:"Jorge Chávez International",            city:"Lima",           country:"Peru",         lat:-12.0219, lng:-77.1143 },
  SCL: { iata:"SCL", name:"Arturo Merino Benítez International",   city:"Santiago",       country:"Chile",        lat:-33.3930, lng:-70.7858 },
  UIO: { iata:"UIO", name:"Mariscal Sucre International",          city:"Quito",          country:"Ecuador",      lat:-0.1292,  lng:-78.3575 },
  // ── Europe ───────────────────────────────────────────────────────────────────
  LHR: { iata:"LHR", name:"London Heathrow",                       city:"London",         country:"UK",           lat:51.4700, lng:-0.4543 },
  LGW: { iata:"LGW", name:"London Gatwick",                        city:"London",         country:"UK",           lat:51.1537, lng:-0.1821 },
  STN: { iata:"STN", name:"London Stansted",                       city:"London",         country:"UK",           lat:51.8850, lng:0.2350  },
  MAN: { iata:"MAN", name:"Manchester Airport",                    city:"Manchester",     country:"UK",           lat:53.3537, lng:-2.2750 },
  EDI: { iata:"EDI", name:"Edinburgh Airport",                     city:"Edinburgh",      country:"UK",           lat:55.9500, lng:-3.3725 },
  CDG: { iata:"CDG", name:"Charles de Gaulle International",       city:"Paris",          country:"France",       lat:49.0097, lng:2.5479  },
  ORY: { iata:"ORY", name:"Paris Orly",                            city:"Paris",          country:"France",       lat:48.7262, lng:2.3652  },
  AMS: { iata:"AMS", name:"Amsterdam Airport Schiphol",            city:"Amsterdam",      country:"Netherlands",  lat:52.3105, lng:4.7683  },
  FRA: { iata:"FRA", name:"Frankfurt Airport",                     city:"Frankfurt",      country:"Germany",      lat:50.0379, lng:8.5622  },
  MUC: { iata:"MUC", name:"Munich Airport",                        city:"Munich",         country:"Germany",      lat:48.3537, lng:11.7860 },
  BER: { iata:"BER", name:"Berlin Brandenburg",                    city:"Berlin",         country:"Germany",      lat:52.3667, lng:13.5033 },
  MAD: { iata:"MAD", name:"Adolfo Suárez Madrid-Barajas",          city:"Madrid",         country:"Spain",        lat:40.4936, lng:-3.5670 },
  BCN: { iata:"BCN", name:"Barcelona El Prat",                     city:"Barcelona",      country:"Spain",        lat:41.2971, lng:2.0785  },
  FCO: { iata:"FCO", name:"Leonardo da Vinci (Fiumicino)",         city:"Rome",           country:"Italy",        lat:41.8003, lng:12.2389 },
  MXP: { iata:"MXP", name:"Milan Malpensa",                        city:"Milan",          country:"Italy",        lat:45.6306, lng:8.7281  },
  ZRH: { iata:"ZRH", name:"Zürich Airport",                        city:"Zürich",         country:"Switzerland",  lat:47.4582, lng:8.5483  },
  GVA: { iata:"GVA", name:"Geneva Airport",                        city:"Geneva",         country:"Switzerland",  lat:46.2370, lng:6.1089  },
  BRU: { iata:"BRU", name:"Brussels Airport",                      city:"Brussels",       country:"Belgium",      lat:50.9014, lng:4.4844  },
  OSL: { iata:"OSL", name:"Oslo Gardermoen",                       city:"Oslo",           country:"Norway",       lat:60.1939, lng:11.1004 },
  ARN: { iata:"ARN", name:"Stockholm Arlanda",                     city:"Stockholm",      country:"Sweden",       lat:59.6497, lng:17.9237 },
  CPH: { iata:"CPH", name:"Copenhagen Airport",                    city:"Copenhagen",     country:"Denmark",      lat:55.6180, lng:12.6560 },
  HEL: { iata:"HEL", name:"Helsinki-Vantaa Airport",               city:"Helsinki",       country:"Finland",      lat:60.3172, lng:24.9633 },
  LIS: { iata:"LIS", name:"Lisbon Humberto Delgado",               city:"Lisbon",         country:"Portugal",     lat:38.7813, lng:-9.1359 },
  ATH: { iata:"ATH", name:"Athens Eleftherios Venizelos",          city:"Athens",         country:"Greece",       lat:37.9364, lng:23.9445 },
  VIE: { iata:"VIE", name:"Vienna International",                  city:"Vienna",         country:"Austria",      lat:48.1103, lng:16.5697 },
  PRG: { iata:"PRG", name:"Václav Havel Airport Prague",           city:"Prague",         country:"Czech Republic",lat:50.1008, lng:14.2600 },
  WAW: { iata:"WAW", name:"Warsaw Chopin Airport",                 city:"Warsaw",         country:"Poland",       lat:52.1657, lng:20.9671 },
  DUB: { iata:"DUB", name:"Dublin Airport",                        city:"Dublin",         country:"Ireland",      lat:53.4264, lng:-6.2499 },
  IST: { iata:"IST", name:"Istanbul Airport",                      city:"Istanbul",       country:"Turkey",       lat:41.2753, lng:28.7519 },
  SAW: { iata:"SAW", name:"Istanbul Sabiha Gökçen",                city:"Istanbul",       country:"Turkey",       lat:40.8983, lng:29.3092 },
  SVO: { iata:"SVO", name:"Sheremetyevo International",            city:"Moscow",         country:"Russia",       lat:55.9730, lng:37.4146 },
  // ── Africa ───────────────────────────────────────────────────────────────────
  JNB: { iata:"JNB", name:"O.R. Tambo International",              city:"Johannesburg",   country:"South Africa", lat:-26.1392, lng:28.2460 },
  CPT: { iata:"CPT", name:"Cape Town International",               city:"Cape Town",      country:"South Africa", lat:-33.9648, lng:18.6017 },
  LOS: { iata:"LOS", name:"Murtala Muhammed International",        city:"Lagos",          country:"Nigeria",      lat:6.5774,  lng:3.3212  },
  ABV: { iata:"ABV", name:"Nnamdi Azikiwe International",          city:"Abuja",          country:"Nigeria",      lat:9.0062,  lng:7.2634  },
  ACC: { iata:"ACC", name:"Kotoka International",                   city:"Accra",          country:"Ghana",        lat:5.6052,  lng:-0.1668 },
  NBO: { iata:"NBO", name:"Jomo Kenyatta International",           city:"Nairobi",        country:"Kenya",        lat:-1.3192, lng:36.9275 },
  ADD: { iata:"ADD", name:"Bole International",                     city:"Addis Ababa",    country:"Ethiopia",     lat:8.9779,  lng:38.7993 },
  CMN: { iata:"CMN", name:"Mohammed V International",              city:"Casablanca",     country:"Morocco",      lat:33.3675, lng:-7.5900 },
  RAK: { iata:"RAK", name:"Marrakech Menara Airport",              city:"Marrakech",      country:"Morocco",      lat:31.6069, lng:-8.0363 },
  CAI: { iata:"CAI", name:"Cairo International Airport",           city:"Cairo",          country:"Egypt",        lat:30.1219, lng:31.4056 },
  DAR: { iata:"DAR", name:"Julius Nyerere International",          city:"Dar es Salaam",  country:"Tanzania",     lat:-6.8781, lng:39.2026 },
  DKR: { iata:"DKR", name:"Blaise Diagne International",           city:"Dakar",          country:"Senegal",      lat:14.6704, lng:-17.0726 },
  // ── Middle East ──────────────────────────────────────────────────────────────
  DXB: { iata:"DXB", name:"Dubai International Airport",           city:"Dubai",          country:"UAE",          lat:25.2532, lng:55.3657 },
  AUH: { iata:"AUH", name:"Abu Dhabi International",               city:"Abu Dhabi",      country:"UAE",          lat:24.4428, lng:54.6508 },
  DOH: { iata:"DOH", name:"Hamad International Airport",           city:"Doha",           country:"Qatar",        lat:25.2731, lng:51.6080 },
  KWI: { iata:"KWI", name:"Kuwait International Airport",          city:"Kuwait City",    country:"Kuwait",       lat:29.2267, lng:47.9689 },
  BAH: { iata:"BAH", name:"Bahrain International Airport",         city:"Manama",         country:"Bahrain",      lat:26.2708, lng:50.6336 },
  AMM: { iata:"AMM", name:"Queen Alia International Airport",      city:"Amman",          country:"Jordan",       lat:31.7226, lng:35.9932 },
  TLV: { iata:"TLV", name:"Ben Gurion International Airport",      city:"Tel Aviv",       country:"Israel",       lat:32.0114, lng:34.8867 },
  RUH: { iata:"RUH", name:"King Khalid International Airport",     city:"Riyadh",         country:"Saudi Arabia", lat:24.9578, lng:46.6989 },
  // ── South Asia ───────────────────────────────────────────────────────────────
  BOM: { iata:"BOM", name:"Chhatrapati Shivaji Maharaj International", city:"Mumbai",     country:"India",        lat:19.0896, lng:72.8656 },
  DEL: { iata:"DEL", name:"Indira Gandhi International",           city:"Delhi",          country:"India",        lat:28.5562, lng:77.1000 },
  BLR: { iata:"BLR", name:"Kempegowda International",              city:"Bangalore",      country:"India",        lat:13.1979, lng:77.7063 },
  MAA: { iata:"MAA", name:"Chennai International",                  city:"Chennai",        country:"India",        lat:12.9941, lng:80.1709 },
  CCU: { iata:"CCU", name:"Netaji Subhas Chandra Bose International", city:"Kolkata",     country:"India",        lat:22.6547, lng:88.4467 },
  KHI: { iata:"KHI", name:"Jinnah International Airport",          city:"Karachi",        country:"Pakistan",     lat:24.9008, lng:67.1608 },
  ISB: { iata:"ISB", name:"Islamabad International Airport",       city:"Islamabad",      country:"Pakistan",     lat:33.6167, lng:72.1014 },
  DAC: { iata:"DAC", name:"Hazrat Shahjalal International",        city:"Dhaka",          country:"Bangladesh",   lat:23.8433, lng:90.3979 },
  CMB: { iata:"CMB", name:"Bandaranaike International",            city:"Colombo",        country:"Sri Lanka",    lat:7.1808,  lng:79.8841 },
  KTM: { iata:"KTM", name:"Tribhuvan International Airport",       city:"Kathmandu",      country:"Nepal",        lat:27.6966, lng:85.3591 },
  MLE: { iata:"MLE", name:"Velana International Airport",          city:"Malé",           country:"Maldives",     lat:4.1918,  lng:73.5290 },
  // ── Southeast Asia ───────────────────────────────────────────────────────────
  SIN: { iata:"SIN", name:"Singapore Changi Airport",              city:"Singapore",      country:"Singapore",    lat:1.3644,  lng:103.9915 },
  KUL: { iata:"KUL", name:"Kuala Lumpur International",            city:"Kuala Lumpur",   country:"Malaysia",     lat:2.7456,  lng:101.7099 },
  BKK: { iata:"BKK", name:"Suvarnabhumi Airport",                  city:"Bangkok",        country:"Thailand",     lat:13.6900, lng:100.7501 },
  HKT: { iata:"HKT", name:"Phuket International Airport",          city:"Phuket",         country:"Thailand",     lat:8.1132,  lng:98.3169  },
  SGN: { iata:"SGN", name:"Tan Son Nhat International",            city:"Ho Chi Minh City", country:"Vietnam",    lat:10.8188, lng:106.6520 },
  HAN: { iata:"HAN", name:"Noi Bai International",                 city:"Hanoi",          country:"Vietnam",      lat:21.2212, lng:105.8072 },
  MNL: { iata:"MNL", name:"Ninoy Aquino International",            city:"Manila",         country:"Philippines",  lat:14.5086, lng:121.0194 },
  CGK: { iata:"CGK", name:"Soekarno-Hatta International",          city:"Jakarta",        country:"Indonesia",    lat:-6.1256, lng:106.6559 },
  DPS: { iata:"DPS", name:"Ngurah Rai International (Bali)",       city:"Bali",           country:"Indonesia",    lat:-8.7467, lng:115.1670 },
  REP: { iata:"REP", name:"Siem Reap International",               city:"Siem Reap",      country:"Cambodia",     lat:13.4107, lng:103.8128 },
  RGN: { iata:"RGN", name:"Yangon International Airport",          city:"Yangon",         country:"Myanmar",      lat:16.9073, lng:96.1332  },
  // ── East Asia ────────────────────────────────────────────────────────────────
  NRT: { iata:"NRT", name:"Narita International Airport",          city:"Tokyo",          country:"Japan",        lat:35.7720, lng:140.3929 },
  HND: { iata:"HND", name:"Tokyo Haneda Airport",                  city:"Tokyo",          country:"Japan",        lat:35.5494, lng:139.7798 },
  KIX: { iata:"KIX", name:"Kansai International Airport",          city:"Osaka",          country:"Japan",        lat:34.4272, lng:135.2440 },
  PEK: { iata:"PEK", name:"Beijing Capital International",         city:"Beijing",        country:"China",        lat:40.0799, lng:116.6031 },
  PVG: { iata:"PVG", name:"Shanghai Pudong International",         city:"Shanghai",       country:"China",        lat:31.1443, lng:121.8083 },
  CAN: { iata:"CAN", name:"Guangzhou Baiyun International",        city:"Guangzhou",      country:"China",        lat:23.3924, lng:113.2988 },
  HKG: { iata:"HKG", name:"Hong Kong International Airport",       city:"Hong Kong",      country:"Hong Kong",    lat:22.3080, lng:113.9185 },
  ICN: { iata:"ICN", name:"Incheon International Airport",         city:"Seoul",          country:"South Korea",  lat:37.4602, lng:126.4407 },
  TPE: { iata:"TPE", name:"Taiwan Taoyuan International",          city:"Taipei",         country:"Taiwan",       lat:25.0777, lng:121.2328 },
  // ── Oceania ──────────────────────────────────────────────────────────────────
  SYD: { iata:"SYD", name:"Sydney Kingsford Smith",                city:"Sydney",         country:"Australia",    lat:-33.9399, lng:151.1753 },
  MEL: { iata:"MEL", name:"Melbourne Airport",                     city:"Melbourne",      country:"Australia",    lat:-37.6690, lng:144.8410 },
  BNE: { iata:"BNE", name:"Brisbane Airport",                      city:"Brisbane",       country:"Australia",    lat:-27.3842, lng:153.1175 },
  PER: { iata:"PER", name:"Perth Airport",                         city:"Perth",          country:"Australia",    lat:-31.9403, lng:115.9669 },
  AKL: { iata:"AKL", name:"Auckland Airport",                      city:"Auckland",       country:"New Zealand",  lat:-37.0082, lng:174.7850 },
  CHC: { iata:"CHC", name:"Christchurch Airport",                  city:"Christchurch",   country:"New Zealand",  lat:-43.4894, lng:172.5320 },
  ZQN: { iata:"ZQN", name:"Queenstown Airport",                    city:"Queenstown",     country:"New Zealand",  lat:-45.0211, lng:168.7392 },
  NAN: { iata:"NAN", name:"Nadi International Airport",            city:"Nadi",           country:"Fiji",         lat:-17.7554, lng:177.4431 },
};

// ─── City / country → primary IATA code ───────────────────────────────────────
const CITY_TO_IATA: Record<string, string> = {
  // North America
  "new york": "JFK", "nyc": "JFK", "new york city": "JFK",
  "los angeles": "LAX", "la": "LAX",
  "chicago": "ORD", "boston": "BOS", "miami": "MIA", "houston": "IAH",
  "dallas": "DFW", "seattle": "SEA", "denver": "DEN", "atlanta": "ATL",
  "san francisco": "SFO", "sf": "SFO",
  "las vegas": "LAS", "phoenix": "PHX", "minneapolis": "MSP",
  "detroit": "DTW", "washington": "IAD", "washington dc": "IAD",
  "toronto": "YYZ", "vancouver": "YVR", "montreal": "YUL",
  "canada": "YYZ", "mexico city": "MEX", "cancun": "CUN", "cancún": "CUN",
  "united states": "JFK", "usa": "JFK", "us": "JFK", "america": "JFK",
  // South America
  "sao paulo": "GRU", "são paulo": "GRU", "rio de janeiro": "GIG", "rio": "GIG",
  "buenos aires": "EZE", "bogota": "BOG", "bogotá": "BOG",
  "lima": "LIM", "santiago": "SCL", "quito": "UIO",
  "brazil": "GRU", "argentina": "EZE", "colombia": "BOG",
  "peru": "LIM", "chile": "SCL",
  // Europe
  "london": "LHR", "uk": "LHR", "united kingdom": "LHR", "england": "LHR",
  "manchester": "MAN", "edinburgh": "EDI", "scotland": "EDI",
  "paris": "CDG", "france": "CDG",
  "amsterdam": "AMS", "netherlands": "AMS", "holland": "AMS",
  "frankfurt": "FRA", "munich": "MUC", "berlin": "BER", "germany": "FRA",
  "madrid": "MAD", "barcelona": "BCN", "spain": "MAD",
  "rome": "FCO", "milan": "MXP", "italy": "FCO",
  "zurich": "ZRH", "zürich": "ZRH", "geneva": "GVA", "switzerland": "ZRH",
  "brussels": "BRU", "belgium": "BRU",
  "oslo": "OSL", "norway": "OSL", "stockholm": "ARN", "sweden": "ARN",
  "copenhagen": "CPH", "denmark": "CPH",
  "helsinki": "HEL", "finland": "HEL",
  "lisbon": "LIS", "portugal": "LIS",
  "athens": "ATH", "greece": "ATH", "santorini": "ATH",
  "vienna": "VIE", "austria": "VIE",
  "prague": "PRG", "czech republic": "PRG", "czechia": "PRG",
  "warsaw": "WAW", "poland": "WAW",
  "dublin": "DUB", "ireland": "DUB",
  "istanbul": "IST", "turkey": "IST",
  "moscow": "SVO", "russia": "SVO",
  "kyoto": "KIX", // Kansai International serves Kyoto
  // Africa
  "johannesburg": "JNB", "south africa": "JNB",
  "cape town": "CPT",
  "lagos": "LOS", "nigeria": "LOS", "abuja": "ABV",
  "accra": "ACC", "ghana": "ACC",
  "nairobi": "NBO", "kenya": "NBO",
  "addis ababa": "ADD", "ethiopia": "ADD",
  "casablanca": "CMN", "morocco": "CMN",
  "marrakech": "RAK", "marrakesh": "RAK",
  "cairo": "CAI", "egypt": "CAI",
  "dar es salaam": "DAR", "tanzania": "DAR",
  "dakar": "DKR", "senegal": "DKR",
  // Middle East
  "dubai": "DXB", "uae": "DXB", "united arab emirates": "DXB",
  "abu dhabi": "AUH", "doha": "DOH", "qatar": "DOH",
  "kuwait": "KWI", "bahrain": "BAH",
  "amman": "AMM", "jordan": "AMM",
  "tel aviv": "TLV", "israel": "TLV",
  "riyadh": "RUH", "saudi arabia": "RUH",
  // South Asia
  "mumbai": "BOM", "bombay": "BOM", "delhi": "DEL", "new delhi": "DEL",
  "bangalore": "BLR", "bengaluru": "BLR",
  "chennai": "MAA", "kolkata": "CCU", "calcutta": "CCU",
  "india": "DEL", "karachi": "KHI", "islamabad": "ISB", "pakistan": "KHI",
  "dhaka": "DAC", "bangladesh": "DAC",
  "colombo": "CMB", "sri lanka": "CMB",
  "kathmandu": "KTM", "nepal": "KTM",
  "maldives": "MLE", "male": "MLE", "malé": "MLE",
  // Southeast Asia
  "singapore": "SIN", "kuala lumpur": "KUL", "kl": "KUL", "malaysia": "KUL",
  "bangkok": "BKK", "thailand": "BKK",
  "phuket": "HKT",
  "ho chi minh": "SGN", "ho chi minh city": "SGN", "saigon": "SGN",
  "hanoi": "HAN", "vietnam": "SGN",
  "manila": "MNL", "philippines": "MNL",
  "jakarta": "CGK", "indonesia": "CGK",
  "bali": "DPS",
  "siem reap": "REP", "cambodia": "REP",
  "yangon": "RGN", "myanmar": "RGN", "rangoon": "RGN",
  // East Asia
  "tokyo": "NRT", "japan": "NRT",
  "osaka": "KIX",
  "beijing": "PEK", "china": "PVG",
  "shanghai": "PVG", "guangzhou": "CAN",
  "hong kong": "HKG",
  "seoul": "ICN", "south korea": "ICN", "korea": "ICN",
  "taipei": "TPE", "taiwan": "TPE",
  // Oceania
  "sydney": "SYD", "australia": "SYD",
  "melbourne": "MEL", "brisbane": "BNE", "perth": "PER",
  "auckland": "AKL", "new zealand": "AKL",
  "christchurch": "CHC",
  "queenstown": "ZQN",
  "nadi": "NAN", "fiji": "NAN",
};

// ─── Haversine great-circle distance (km) ─────────────────────────────────────
export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ─── City/text → Airport lookup ───────────────────────────────────────────────
export function findAirport(query: string): Airport | null {
  if (!query) return null;
  const q = query.trim().toUpperCase();

  // 1. Try direct IATA code
  if (AIRPORTS[q]) return AIRPORTS[q];

  // 2. Try city lookup (case-insensitive)
  const lower = query.toLowerCase().trim();
  const iata = CITY_TO_IATA[lower];
  if (iata && AIRPORTS[iata]) return AIRPORTS[iata];

  // 3. Partial match on city names in lookup table
  for (const [key, code] of Object.entries(CITY_TO_IATA)) {
    if (lower.includes(key) || key.includes(lower)) {
      if (AIRPORTS[code]) return AIRPORTS[code];
    }
  }

  // 4. Partial match on airport city/name fields
  for (const ap of Object.values(AIRPORTS)) {
    if (
      ap.city.toLowerCase().includes(lower) ||
      ap.country.toLowerCase().includes(lower) ||
      ap.name.toLowerCase().includes(lower)
    ) {
      return ap;
    }
  }

  return null;
}

// ─── Realistic airline pricing model ─────────────────────────────────────────
// Calibrated against real Economy class fares (round-trip, per person, USD).
// Based on global airline yield data (~$0.089/RPK average) with budget/peak variance.
export function estimateFlightPrice(distanceKm: number): {
  min: number;
  max: number;
  distanceKm: number;
  flightHours: string;
} {
  let midPrice: number;

  if (distanceKm < 300) {
    midPrice = 50 + 0.30 * distanceKm;        // Very short — high fixed cost ratio
  } else if (distanceKm < 800) {
    midPrice = 70 + 0.22 * distanceKm;        // Short haul
  } else if (distanceKm < 2000) {
    midPrice = 100 + 0.14 * distanceKm;       // Medium haul
  } else if (distanceKm < 4500) {
    midPrice = 160 + 0.09 * distanceKm;       // Long haul begins
  } else if (distanceKm < 8000) {
    midPrice = 250 + 0.068 * distanceKm;      // Intercontinental
  } else {
    midPrice = 380 + 0.053 * distanceKm;      // Ultra long haul
  }

  // Budget airlines can be ~50-55% of mid; peak/last-minute ~150-180%
  const minMultiplier = distanceKm > 6000 ? 0.55 : 0.50;
  const maxMultiplier = distanceKm > 8000 ? 1.85 : 1.65;

  const min = Math.round((midPrice * minMultiplier) / 10) * 10;
  const max = Math.round((midPrice * maxMultiplier) / 10) * 10;

  // Rough flight-hours estimate (avg ground speed ~850 km/h + overheads)
  const rawHours = distanceKm / 820;
  const hrs = Math.round(rawHours);
  const flightHours =
    rawHours < 1.5
      ? `${Math.round(rawHours * 60)} min`
      : hrs <= 5
      ? `${hrs} – ${hrs + 1} hrs`
      : `${hrs} – ${hrs + 2} hrs`;

  return { min: Math.max(min, 40), max: Math.max(max, 80), distanceKm: Math.round(distanceKm), flightHours };
}

// ─── Main entry point used by search page ─────────────────────────────────────
export function calculateFlightCost(
  fromQuery: string,
  toQuery: string
): {
  min: number;
  max: number;
  distanceKm: number;
  flightHours: string;
  fromAirport: Airport | null;
  toAirport: Airport | null;
  found: boolean;
} {
  const from = findAirport(fromQuery);
  const to = findAirport(toQuery);

  if (!from || !to) {
    return { min: 0, max: 0, distanceKm: 0, flightHours: "–", fromAirport: from, toAirport: to, found: false };
  }

  const dist = haversineKm(from.lat, from.lng, to.lat, to.lng);
  const { min, max, flightHours } = estimateFlightPrice(dist);

  return { min, max, distanceKm: Math.round(dist), flightHours, fromAirport: from, toAirport: to, found: true };
}
