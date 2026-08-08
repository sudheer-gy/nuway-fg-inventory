export const PRODUCTS = ["BINDER","WRAPPER","CB","BOTANICAL","FILM","FLAKES","STARCH"];
export const NUFILM = ["CB","BOTANICAL","FILM","FLAKES","STARCH"];
export const NUWAY  = ["BINDER","WRAPPER"];

export const PRODUCT_META = {
  BINDER:   { color:"#4F8EF7", dim:"rgba(79,142,247,0.15)",  label:"NuWay",  scale:[1,2,3,4,5] },
  WRAPPER:  { color:"#2DD4A8", dim:"rgba(45,212,168,0.15)",  label:"NuWay",  scale:[1,2,3,4,5] },
  CB:       { color:"#FF6B35", dim:"rgba(255,107,53,0.15)",   label:"NuFilm", scale:[4] },
  BOTANICAL:{ color:"#9B72E6", dim:"rgba(155,114,230,0.15)",  label:"NuFilm", scale:[5] },
  FILM:     { color:"#36B9D4", dim:"rgba(54,185,212,0.15)",   label:"NuFilm", scale:[1,2,3] },
  FLAKES:   { color:"#F0C040", dim:"rgba(240,192,64,0.15)",   label:"NuFilm", scale:[] },
  STARCH:   { color:"#48C78E", dim:"rgba(72,199,142,0.15)",   label:"NuFilm", scale:[] },
};

export const CUSTOMERS = {
  SENCOL: { name:"Sensient Colors Inc.",         city:"Milwaukee, WI" },
  SENCAN: { name:"Sensient Colors Canada Ltd.",  city:"Toronto, ON" },
  WINAUT: { name:"Winslow Automation Inc.",      city:"Hartford, CT" },
  STANDA: { name:"Standard Industries LLC",      city:"New Haven, CT" },
};

export const TYPE_SIZES = [
  { typeSize:"RBV 37MMXL",   product:"BINDER",   tare:7.1  },
  { typeSize:"BB 2 1/4L",    product:"BINDER",   tare:7.1  },
  { typeSize:"W2492 30MM",   product:"WRAPPER",  tare:8.8  },
  { typeSize:"W1501 30.3MM", product:"WRAPPER",  tare:8.8  },
  { typeSize:"W3401 30.3MM", product:"WRAPPER",  tare:8.8  },
  { typeSize:"CWV 35.5MM",   product:"CB",       tare:7.9  },
  { typeSize:"HWCV 48MM",    product:"CB",       tare:7.2  },
  { typeSize:"CWV 28.5MM",   product:"CB",       tare:8.2  },
  { typeSize:"BHBGS 107MML", product:"BOTANICAL",tare:6.0  },
  { typeSize:"BHBGD 44MML",  product:"BOTANICAL",tare:6.85 },
  { typeSize:"BHBGS 60MML",  product:"BOTANICAL",tare:7.1  },
  { typeSize:"LWG160P 4",    product:"FILM",     tare:6.2  },
  { typeSize:"NFS110P 4",    product:"FILM",     tare:6.2  },
  { typeSize:"NF 040 D",     product:"FLAKES",   tare:2.0  },
  { typeSize:"NF 030 D",     product:"FLAKES",   tare:2.0  },
  { typeSize:"NF 1000P",     product:"STARCH",   tare:2.0  },
  { typeSize:"NF 1900 D",    product:"STARCH",   tare:2.0  },
];

export const MOCK_INVENTORY = [
  { id:1,  date:"2026-08-07", product:"BINDER",   typeSize:"RBV 37MMXL",   carton:"1459450", pallet:126285, gross:58.55, tare:7.1,  so:0, inv:0, run1:30207, mr1:3 },
  { id:2,  date:"2026-08-07", product:"BINDER",   typeSize:"RBV 37MMXL",   carton:"1459451", pallet:126285, gross:57.90, tare:7.1,  so:0, inv:0, run1:30207, mr1:3 },
  { id:3,  date:"2026-08-07", product:"BINDER",   typeSize:"BB 2 1/4L",    carton:"1459452", pallet:126286, gross:52.10, tare:7.1,  so:0, inv:0, run1:30207, mr1:3 },
  { id:4,  date:"2026-08-06", product:"WRAPPER",  typeSize:"W2492 30MM",   carton:"2429303", pallet:225193, gross:47.70, tare:8.8,  so:0, inv:0, run1:30208, mr1:1 },
  { id:5,  date:"2026-08-06", product:"WRAPPER",  typeSize:"W1501 30.3MM", carton:"2429304", pallet:225193, gross:49.20, tare:8.8,  so:0, inv:0, run1:30208, mr1:1 },
  { id:6,  date:"2026-08-05", product:"CB",        typeSize:"CWV 35.5MM",   carton:"4393320", pallet:88001,  gross:44.20, tare:7.9,  so:0, inv:0, run1:29900, mr1:2 },
  { id:7,  date:"2026-08-05", product:"CB",        typeSize:"CWV 35.5MM",   carton:"4393321", pallet:88001,  gross:43.80, tare:7.9,  so:0, inv:0, run1:29900, mr1:2 },
  { id:8,  date:"2026-08-06", product:"BOTANICAL", typeSize:"BHBGS 107MML", carton:"5001234", pallet:55001,  gross:32.50, tare:6.0,  so:0, inv:0, run1:12001, mr1:1 },
  { id:9,  date:"2026-08-06", product:"BOTANICAL", typeSize:"BHBGD 44MML",  carton:"5001235", pallet:55001,  gross:28.20, tare:6.85, so:0, inv:0, run1:12001, mr1:1 },
  { id:10, date:"2026-07-28", product:"FLAKES",   typeSize:"NF 040 D",     carton:"072801001",pallet:0,     gross:24.00, tare:2.0,  so:0, inv:0, run1:8001,  mr1:5 },
  { id:11, date:"2026-07-28", product:"STARCH",   typeSize:"NF 1000P",     carton:"072801101",pallet:0,     gross:22.00, tare:2.0,  so:0, inv:0, run1:8002,  mr1:3 },
  { id:12, date:"2026-08-07", product:"WRAPPER",  typeSize:"W3401 30.3MM", carton:"2429310", pallet:225195, gross:46.80, tare:8.8,  so:0, inv:0, run1:30209, mr1:2 },
];

export const MOCK_PACKING_LABELS = [
  { id:101, ts:"2026-08-07 08:12", product:"BINDER",   typeSize:"RBV 37MMXL",   carton:1459455, gross:59.1, tare:7.1,  post:0, scale:1 },
  { id:102, ts:"2026-08-07 08:14", product:"BINDER",   typeSize:"RBV 37MMXL",   carton:1459456, gross:58.4, tare:7.1,  post:0, scale:1 },
  { id:103, ts:"2026-08-07 08:18", product:"WRAPPER",  typeSize:"W2492 30MM",   carton:2429311, gross:48.2, tare:8.8,  post:0, scale:2 },
  { id:104, ts:"2026-08-07 09:05", product:"CB",        typeSize:"CWV 35.5MM",   carton:4393450, gross:43.6, tare:7.9,  post:0, scale:4 },
  { id:105, ts:"2026-08-07 09:08", product:"CB",        typeSize:"CWV 35.5MM",   carton:4393451, gross:44.1, tare:7.9,  post:0, scale:4 },
  { id:106, ts:"2026-08-07 09:45", product:"BOTANICAL", typeSize:"BHBGS 107MML", carton:5001240, gross:31.8, tare:6.0,  post:0, scale:5 },
  { id:107, ts:"2026-08-06 14:30", product:"BINDER",   typeSize:"RBV 37MMXL",   carton:1459400, gross:57.0, tare:7.1,  post:1, scale:1 },
  { id:108, ts:"2026-08-06 15:00", product:"WRAPPER",  typeSize:"W2492 30MM",   carton:2429300, gross:46.5, tare:8.8,  post:1, scale:2 },
];

export const MOCK_SHIP_ORDERS = [
  { id:2121, custKey:"SENCOL", date:"2026-08-10", collect:"COLLECT", po:"#10632", via:"SEA FREIGHT", status:"OPEN",     lbs:8500, addrNum:1 },
  { id:2120, custKey:"SENCAN", date:"2026-08-05", collect:"COLLECT", po:"#54891", via:"ABF",         status:"OPEN",     lbs:5200, addrNum:1 },
  { id:2118, custKey:"WINAUT", date:"2026-07-30", collect:"PREPAID", po:"#33210", via:"UPS FREIGHT",  status:"INVOICED", lbs:4200, addrNum:1 },
];

export const TREND_DATA = {
  BINDER:   [3800,3820,3750,3900,3850,3810,3722],
  WRAPPER:  [1200,1250,1180,1300,1280,1220,1195],
  CB:       [220, 235, 240, 250, 248, 245, 247],
  BOTANICAL:[0,   10,  25,  40,  30,  20,  0  ],
  FILM:     [0,   0,   5,   8,   3,   0,   0  ],
  FLAKES:   [12,  10,  8,   9,   8,   9,   8  ],
  STARCH:   [10,  9,   8,   10,  9,   9,   9  ],
};
