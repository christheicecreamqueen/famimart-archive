// ── Store data ───────────────────────────────────────────────────
const stores = [
  // Taipei
  {
    id: 1, name: "全家 信義旗艦店", english: "FamilyMart Xinyi Flagship",
    city: "Taipei", area: "信義區",
    lat: 25.0330, lng: 121.5654,
    type: "flagship",
    note: "One of Taipei's most iconic FamilyMart locations, with a full soft-serve counter.",
    address: "台北市信義區信義路五段"
  },
  {
    id: 2, name: "全家 西門町店", english: "FamilyMart Ximending",
    city: "Taipei", area: "萬華區",
    lat: 25.0424, lng: 121.5079,
    type: "regular",
    note: "Popular spot in the heart of Ximending shopping district.",
    address: "台北市萬華區西門町"
  },
  {
    id: 3, name: "全家 師大夜市店", english: "FamilyMart Shida Night Market",
    city: "Taipei", area: "大安區",
    lat: 25.0268, lng: 121.5295,
    type: "regular",
    note: "Convenient stop near Shida Night Market.",
    address: "台北市大安區師大路"
  },
  {
    id: 4, name: "全家 東區旗艦店", english: "FamilyMart East District Flagship",
    city: "Taipei", area: "大安區",
    lat: 25.0415, lng: 121.5508,
    type: "flagship",
    note: "Busy flagship in Taipei's East District shopping area.",
    address: "台北市大安區忠孝東路四段"
  },
  // New Taipei
  {
    id: 5, name: "全家 淡水老街店", english: "FamilyMart Tamsui Old Street",
    city: "New Taipei", area: "淡水區",
    lat: 25.1697, lng: 121.4381,
    type: "regular",
    note: "Perfect stop while exploring Tamsui Old Street.",
    address: "新北市淡水區中正路"
  },
  {
    id: 6, name: "全家 板橋車站店", english: "FamilyMart Banqiao Station",
    city: "New Taipei", area: "板橋區",
    lat: 25.0143, lng: 121.4638,
    type: "regular",
    note: "High-traffic location at Banqiao train station.",
    address: "新北市板橋區縣民大道"
  },
  // Taichung
  {
    id: 7, name: "全家 逢甲夜市店", english: "FamilyMart Fengjia Night Market",
    city: "Taichung", area: "西屯區",
    lat: 24.1817, lng: 120.6460,
    type: "flagship",
    note: "Iconic location near Taiwan's busiest night market.",
    address: "台中市西屯區逢甲路"
  },
  {
    id: 8, name: "全家 台中旗艦店", english: "FamilyMart Taichung Flagship",
    city: "Taichung", area: "中區",
    lat: 24.1388, lng: 120.6861,
    type: "flagship",
    note: "Central Taichung flagship with full dessert selection.",
    address: "台中市中區三民路"
  },
  // Tainan
  {
    id: 9, name: "全家 台南中正店", english: "FamilyMart Tainan Zhongzheng",
    city: "Tainan", area: "中西區",
    lat: 22.9908, lng: 120.2133,
    type: "regular",
    note: "Great base for exploring historic Tainan.",
    address: "台南市中西區中正路"
  },
  {
    id: 10, name: "全家 安平店", english: "FamilyMart Anping",
    city: "Tainan", area: "安平區",
    lat: 22.9986, lng: 120.1614,
    type: "regular",
    note: "Near Anping Fort — perfect post-sightseeing ice cream stop.",
    address: "台南市安平區安平路"
  },
  // Kaohsiung
  {
    id: 11, name: "全家 六合夜市店", english: "FamilyMart Liuhe Night Market",
    city: "Kaohsiung", area: "新興區",
    lat: 22.6304, lng: 120.2986,
    type: "flagship",
    note: "Prime spot near Liuhe Night Market in Kaohsiung.",
    address: "高雄市新興區六合二路"
  },
  {
    id: 12, name: "全家 美麗島店", english: "FamilyMart Formosa Boulevard",
    city: "Kaohsiung", area: "苓雅區",
    lat: 22.6273, lng: 120.3014,
    type: "regular",
    note: "Near the famous Formosa Boulevard MRT station.",
    address: "高雄市苓雅區中山一路"
  },
  // Hualien
  {
    id: 13, name: "全家 花蓮市區店", english: "FamilyMart Hualien City",
    city: "Hualien", area: "花蓮市",
    lat: 23.9769, lng: 121.6044,
    type: "regular",
    note: "Gateway store for East Coast adventurers.",
    address: "花蓮市中山路"
  },
  // Kenting
  {
    id: 14, name: "全家 墾丁大街店", english: "FamilyMart Kenting Street",
    city: "Pingtung", area: "恆春鎮",
    lat: 21.9488, lng: 120.8004,
    type: "flagship",
    note: "The most famous Fami stop in all of Kenting — legendary soft-serve after the beach!",
    address: "屏東縣恆春鎮墾丁路"
  },
  // Jiufen
  {
    id: 15, name: "全家 九份店", english: "FamilyMart Jiufen",
    city: "New Taipei", area: "瑞芳區",
    lat: 25.1090, lng: 121.8440,
    type: "regular",
    note: "Cozy stop in the scenic hillside town of Jiufen.",
    address: "新北市瑞芳區基山街"
  },
];

// ── Map init ─────────────────────────────────────────────────────
const map = L.map("map", {
  center: [23.8, 121.0],
  zoom: 8,
  zoomControl: true,
});

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '© <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors',
  maxZoom: 19,
}).addTo(map);

// ── Custom icons ─────────────────────────────────────────────────
function makeIcon(type) {
  return L.divIcon({
    className: "",
    html: `<div class="map-pin ${type}">🍦</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -36],
  });
}

// ── Add markers ──────────────────────────────────────────────────
const storeList = document.getElementById("storeList");

stores.forEach(store => {
  // Map marker
  const marker = L.marker([store.lat, store.lng], { icon: makeIcon(store.type) }).addTo(map);
  marker.bindPopup(`
    <div class="map-popup">
      <div class="popup-type ${store.type}">${store.type === "flagship" ? "⭐ Flagship" : "📍 Store"}</div>
      <div class="popup-name">${store.name}</div>
      <div class="popup-english">${store.english}</div>
      <div class="popup-address">${store.address}</div>
      <div class="popup-note">${store.note}</div>
    </div>
  `);

  // Sidebar card
  const card = document.createElement("div");
  card.className = `store-card ${store.type}`;
  card.innerHTML = `
    <div class="store-card-top">
      <div class="store-name">${store.name}</div>
      <span class="store-badge ${store.type}">${store.type === "flagship" ? "⭐ Flagship" : store.city}</span>
    </div>
    <div class="store-english">${store.english}</div>
    <div class="store-note">${store.note}</div>
  `;
  card.addEventListener("click", () => {
    map.flyTo([store.lat, store.lng], 15, { duration: 1 });
    marker.openPopup();
    document.querySelectorAll(".store-card").forEach(c => c.classList.remove("active"));
    card.classList.add("active");
  });
  storeList.appendChild(card);
});
