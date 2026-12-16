// AgriSea marketplace client and local interface state.
const imageAssets = window.AGRISEA_IMAGE_ASSETS;
const videoAssets = imageAssets.videos;
const products = [
  { id: "p1", name: "Ikan Kakap Merah Segar", 
              category: "Hasil Laut", 
              price: 68000, unit: "kg", 
              stock: 32, 
              location: "Sendang Biru, Malang", 
              seller: "Nelayan Bahari", 
              rating: 4.9, 
              image: imageAssets.products.p1, 
              description: "Kakap merah segar hasil tangkapan nelayan lokal. Dikemas dengan penanganan yang menjaga kesegaran." 
            },
  { id: "p2", name: "Udang Vaname", 
              category: "Hasil Laut", 
              price: 72000, 
              unit: "kg", 
              stock: 24, 
              location: "Sidoarjo, Jawa Timur", 
              seller: "Tambak Mina", 
              rating: 4.8, 
              image: imageAssets.products.p2, 
              description: "Udang vaname pilihan, cocok untuk kebutuhan restoran, catering, dan rumah tangga." },
  { id: "p3", name: "Tomat Merah Grade A", 
              category: "Sayuran", 
              price: 14000, 
              unit: "kg", 
              stock: 80, 
              location: "Pujon, Malang", 
              seller: "Tani Makmur", 
              rating: 4.7, 
              image: imageAssets.products.p3, 
              description: "Tomat segar dipanen berdasarkan pesanan untuk menjaga kualitas produk." },
  { id: "p4", name: "Alpukat Mentega", 
              category: "Buah", 
              price: 28000, 
              unit: "kg", 
              stock: 45, 
              location: "Batu, Jawa Timur", 
              seller: "Kebun Sejahtera", 
              rating: 4.9, 
              image: imageAssets.products.p4, 
              description: "Alpukat mentega dengan tekstur lembut dan rasa gurih." },
  { id: "p5", name: "Cabai Rawit Merah", 
              category: "Rempah", 
              price: 39000, 
              unit: "kg", 
              stock: 18, 
              location: "Karangploso, Malang", 
              seller: "Tani Makmur", 
              rating: 4.6, 
              image: imageAssets.products.p5, 
              description: "Cabai rawit merah pilihan untuk kebutuhan dapur dan usaha kuliner." },
  { id: "p6", name: "Beras Organik Premium", 
              category: "Bahan Pokok", 
              price: 18500, 
              unit: "kg", 
              stock: 120, 
              location: "Banyuwangi, Jawa Timur", 
              seller: "Padi Nusantara", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "Beras pilihan dengan proses budidaya yang memperhatikan lingkungan." },
  { id: "p7", name: "ikan tuna segar", 
              category: "Hasil Laut", 
              price: 20000, 
              unit: "kg", 
              stock: 120, 
              location: "Banyuwangi, Jawa Timur", 
              seller: "toko mas seto", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "ikan tuna segar dari perairan indonesia" },
   { id: "p8", name: "ikan tenggiri", 
              category: "Hasil Laut", 
              price: 18000, 
              unit: "kg", 
              stock: 120, 
              location: "Banyuwangi, Jawa Timur", 
              seller: "toko mbokne anton", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "ikan tenggiri dari nelayana banyuwangi" },
{ id: "p9", name: "ikan lemuru", 
              category: "Hasil Laut", 
              price: 15000, 
              unit: "kg", 
              stock: 120, 
              location: "Malang, Jawa Timur", 
              seller: "toko hasil laut fish", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "ikan lemuru dari nelayana malang selatan" },
{ id: "p10", name: "ikan kakap merah", 
              category: "Hasil Laut", 
              price: 25000, 
              unit: "kg", 
              stock: 120, 
              location: "Malang, Jawa Timur", 
              seller: "toko mbak kafa", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "ikan kakap merah dari nelayana malang selatan" },
{ id: "p11", name: "ikan semar", 
              category: "Hasil Laut", 
              price: 20000, 
              unit: "kg", 
              stock: 120, 
              location: "Malang, Jawa Timur", 
              seller: "toko ikan perairan sendang biru", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "ikan kakap semar dari nelayana malang selatan" },
{ id: "p12", name: "cumi cumi segar", 
              category: "Hasil Laut", 
              price: 20000, 
              unit: "kg", 
              stock: 120, 
              location: "Malang, Jawa Timur", 
              seller: "toko seaafood fresh", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "cumi cumi segar dari perairan malang" },
{ id: "p13", name: "udang segar", 
              category: "Hasil Laut", 
              price: 20000, 
              unit: "kg", 
              stock: 120, 
              location: "Malang, Jawa Timur", 
              seller: "toko hasil laut", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "udang segar dari perairan malang" },
{ id: "p14", name: "kerang hijau segar", 
              category: "Hasil Laut", 
              price: 20000, 
              unit: "kg", 
              stock: 120, 
              location: "Malang, Jawa Timur", 
              seller: "hasil laut nusantara", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "kerang hijau segar dari perairan Malang." },
{ id: "p15", name: "Kubis Segar", 
              category: "Sayuran", 
              price: 9000, 
              unit: "kg", 
              stock: 120, 
              location: "Lumajang, Jawa Timur", 
              seller: "hasil tani lumajang", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "Kubis segar dari Lumajang." },
{ id: "p16", name: "brokoli segar", 
              category: "Sayuran", 
              price: 10000, 
              unit: "kg", 
              stock: 120, 
              location: "Blitar,Jawa Timur", 
              seller: "Kabol jaya mandiri Blitar", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "Brokoli segar dari Blitar." },
{ id: "p17", name: "bawang putih", 
              category: "Rempah", 
              price: 11000, 
              unit: "kg", 
              stock: 120, 
              location: "Bandung,Jawa Barat", 
              seller: "Mitra Tani Bandung", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "Bawang putih segar dari Bandung." },
{ id: "p18", name: "wortel ", 
              category: "Sayuran", 
              price: 10000, 
              unit: "kg", 
              stock: 120, 
              location: "Bandung,Jawa Barat", 
              seller: "poska pertanian", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "Wortel segar langsung dari petani." },
{ id: "p19", name: "Tomat ", 
              category: "Sayuran", 
              price: 9000, 
              unit: "kg", 
              stock: 120, 
              location: "Cimahi,Jawa Barat", 
              seller: "maju segar", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "Tomat segar dari petani." },
{ id: "p20", name: "Cabai ijo besar ", 
              category: "Sayuran", 
              price: 8000, 
              unit: "kg", 
              stock: 120, 
              location: "Srengat,Jawa Timur", 
              seller: "Bapak kabol", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "Cabai hijau besar, dipetik segar." },
{ id: "p21", name: "Cabai rawit ", 
              category: "Rempah", 
              price: 9000, 
              unit: "kg", 
              stock: 120, 
              location: "Srengat,Jawa Timur", 
              seller: "Trans Cabe", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "Cabai rawit segar." },
{ id: "p22", name: "Bawang Merah ", 
              category: "Rempah", 
              price: 10000, 
              unit: "kg", 
              stock: 120, 
              location: "Brebes, Jawa tengah", 
              seller: "Tani Makmur Brebes", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "Bawang merah segar dengan umbi padat." },
{ id: "p23", name: "Cabai Merah Kecil ", 
              category: "Rempah", 
              price: 7000, 
              unit: "kg", 
              stock: 120, 
              location: "Magelang, Jawa tengah", 
              seller: "Agro Merapi Segar", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "Cabai merah kecil yang dipetik langsung dari petani." },
{ id: "p24", name: "Jagung Manis", 
              category: "Sayuran", 
              price: 5000, 
              unit: "kg", 
              stock: 120, 
              location: "Kediri, Jawa Timur", 
              seller: "Sumer Rejeki Tani", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "Jagung manis hibrida dengan tongkol besar." },
{ id: "p25", name: "Singkong ", 
              category: "Bahan Pokok", 
              price: 5000, 
              unit: "kg", 
              stock: 120, 
              location: "Kediri, Jawa Timur", 
              seller: "Lumbung Bumi Gunung Kidul", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "Singkong berkualitas tinggi." },
{ id: "p26", name: "Kentang ", 
              category: "Bahan Pokok", 
              price: 7000, 
              unit: "kg", 
              stock: 120, 
              location: "Banjarnegara Dieng, Jawa Tengah", 
              seller: "Dieng Highland Farm", 
              rating: 4.8, 
              image: imageAssets.products.p6, 
              description: "Kentang dataran tinggi dengan kulit bersih." },
]; 

// Resolve each catalog photo from the shared assets by product ID.
products.forEach((product) => {
  const image = imageAssets.products[product.id];
  if (!image) {
    console.error(`Foto katalog untuk produk "${product.id}" tidak ditemukan.`);
  }
  product.image = image || imageAssets.sellerProductPlaceholder;
});
const auctionLots = [
  { id:"auction-kakap", productId:"p1", category:"Ikan", startingBid:52000, increment:2000, quantity:35, initialBids:6, endingLabel:"Berakhir dalam 1 jam 25 menit" },
  { id:"auction-udang", productId:"p2", category:"Udang", startingBid:58000, increment:2500, quantity:24, initialBids:4, endingLabel:"Berakhir dalam 2 jam 10 menit" },
  { id:"auction-tuna", productId:"p7", category:"Ikan", startingBid:16500, increment:1000, quantity:80, initialBids:9, endingLabel:"Berakhir dalam 3 jam 40 menit" },
  { id:"auction-cumi", productId:"p12", category:"Cumi & Kerang", startingBid:17000, increment:1000, quantity:30, initialBids:3, endingLabel:"Berakhir hari ini pukul 18.00" }
];

const videos = [
  { 
    id: "v1", 
    creator: "Dapur Pesisir", 
    handle: "@dapurpesisir", 
    caption: "Rahasia ikan bakar bumbu pesisir. Bahan segarnya bisa langsung kamu dapatkan di AgriSea! #ResepNusantara", 
    category: "Hasil Laut", 
    videoUrl: videoAssets.v1,
    views: 12800, 
    likes: 1200, 
    productIds: ["p1"] 
  },
  { 
    id: "v2", 
    creator: "Tani Pujon", 
    handle: "@tanipujon", 
    caption: "Panen tomat pagi ini. Dipetik saat matang dan siap dikirim ke dapur usaha Anda.", 
    category: "Sayuran", 
    videoUrl: videoAssets.v2, 
    views: 8400, likes: 870, 
    productIds: ["p3"] 
  },
  { 
    id: "v3", 
    creator: "Seafood Daily", 
    handle: "@seafooddaily", 
    caption: "Cara memilih udang segar untuk menu restoran. Perhatikan tekstur dan aromanya.", 
    category: "Hasil Laut", 
    videoUrl: videoAssets.v3, 
    views: 19200, 
    likes: 2100, 
    productIds: ["p2"] 
  },
  { 
    id: "v4", 
    creator: "Kebun Sejahtera", 
    handle: "@kebunsejahtera", 
    caption: "Mengenal alpukat mentega pilihan dari kebun Batu. Dari petani lokal untuk keluarga Indonesia.", 
    category: "Buah", 
    videoUrl: videoAssets.v4, 
    views: 6200, 
    likes: 540, 
    productIds: ["p4"] 
  },
  { 
    id: "v5", 
    creator: "Kebun mas seto", 
    handle: "@kebunseto", 
    caption: "Mengenal produk dari kebun mas seto", 
    category: "Sayuran", 
    videoUrl: videoAssets.v5, 
    views: 6200, 
    likes: 540, 
    productIds: ["p3"] 
  },
  {
    id: "v6",
    creator: "AgriSea",
    handle: "@agrisea",
    caption: "Video produk AgriSea (v6.mp4).",
    category: "Lainnya",
    videoUrl: videoAssets.v6,
    views: 0,
    likes: 0,
    productIds: []
  },
  {
    id: "v7",
    creator: "AgriSea",
    handle: "@agrisea",
    caption: "Video produk AgriSea (v7.mp4).",
    category: "Lainnya",
    videoUrl: videoAssets.v7,
    views: 0,
    likes: 0,
    productIds: []
  },
  {
    id: "v8",
    creator: "AgriSea",
    handle: "@agrisea",
    caption: "Video produk AgriSea (v8.mp4).",
    category: "Lainnya",
    videoUrl: videoAssets.v8,
    views: 0,
    likes: 0,
    productIds: []
  },
  {
    id: "v9",
    creator: "AgriSea",
    handle: "@agrisea",
    caption: "Video produk AgriSea (v9.mp4).",
    category: "Lainnya",
    videoUrl: videoAssets.v9,
    views: 0,
    likes: 0,
    productIds: []
  },
  {
    id: "v11",
    creator: "AgriSea",
    handle: "@agrisea",
    caption: "Video produk AgriSea (v11.mp4).",
    category: "Lainnya",
    videoUrl: videoAssets.v11,
    views: 0,
    likes: 0,
    productIds: []
  }
];

const dailyRecipes = [
  {
    id: "kakap-sambal-tomat",
    name: "Kakap Bakar Sambal Tomat",
    description: "Kakap segar dipadukan dengan tomat dan cabai untuk menu bakar bercita rasa pedas.",
    ingredients: [{ id: "p1", quantity: 1 }, { id: "p3", quantity: 1 }, { id: "p5", quantity: 1 }]
  },
  {
    id: "udang-tumis-nasi",
    name: "Udang Tumis Cabai dengan Nasi",
    description: "Udang pilihan, cabai rawit, dan beras organik untuk satu paket makan lengkap.",
    ingredients: [{ id: "p2", quantity: 1 }, { id: "p5", quantity: 1 }, { id: "p6", quantity: 1 }]
  },
  {
    id: "nasi-salad-alpukat",
    name: "Nasi dengan Salad Tomat Alpukat",
    description: "Beras organik disajikan dengan tomat segar dan alpukat mentega.",
    ingredients: [{ id: "p6", quantity: 1 }, { id: "p3", quantity: 1 }, { id: "p4", quantity: 1 }]
  },
  
];

const storageKey = "agrisea-main-v1";
const categories = ["Hasil Laut", "Sayuran", "Buah", "Bahan Pokok", "Rempah"];
let state = loadState();
state.auth = null;
let activeFilter = "Semua";
let activeVideoCategory = "Semua";
let activeWholesaleGrade = "Semua";
let activeAuctionFilter = "Semua";
let currentVideoIndex = 0;
let pendingCheckout = false;
let toastTimer;
let pendingAdminConfirm = null;
const uploadedMediaUrls = new Map();
let uploadedMediaDatabasePromise;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const money = (value) => new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
}).format(value);
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);

function loadState() {
  const defaults = {
    cart: {},
    extraProducts: [],
    extraVideos: [],
    partnerApplications: [],
    repeatOrders: [],
    adminDeletedProducts: [],
    adminProductOverrides: {},
    adminPartners: [],
    adminB2B: [],
    adminQC: [],
    adminCategories: ["Hasil Laut","Sayuran","Buah","Bahan Pokok","Rempah"],
    adminSettings: { adminName:"Admin AgriSea", adminEmail:"", commission:5, orderStatus:"Menunggu Pembayaran", notifications:true, b2bOnly:true },
    likedVideos: [],
    following: [],
    orders: [],
    productRatings: [],
    auctionBids: [],
    activity: [],
    activityCount: 0,
    scores: {},
    inventory: {},
    profileName: "Pengguna AgriSea",
    auth: null,
    accounts: []
  };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (!saved || typeof saved !== "object") return defaults;
    const accounts = Array.isArray(saved.accounts)
      ? saved.accounts.filter((account) => account &&
        ["customer", "b2b", "seller", "admin"].includes(account.role) &&
        typeof account.email === "string" &&
        typeof account.displayName === "string")
      : [];
    return {
      ...defaults,
      ...saved,
      cart: saved.cart && typeof saved.cart === "object" ? saved.cart : {},
      extraProducts: Array.isArray(saved.extraProducts) ? saved.extraProducts : [],
      extraVideos: Array.isArray(saved.extraVideos) ? saved.extraVideos : [],
      partnerApplications: Array.isArray(saved.partnerApplications) ? saved.partnerApplications : defaults.partnerApplications,
      repeatOrders: Array.isArray(saved.repeatOrders) ? saved.repeatOrders : [],
      adminDeletedProducts: Array.isArray(saved.adminDeletedProducts) ? saved.adminDeletedProducts : defaults.adminDeletedProducts,
      adminProductOverrides: saved.adminProductOverrides && typeof saved.adminProductOverrides === "object" ? saved.adminProductOverrides : {},
      adminPartners: Array.isArray(saved.adminPartners) ? saved.adminPartners : defaults.adminPartners,
      adminB2B: Array.isArray(saved.adminB2B) ? saved.adminB2B : defaults.adminB2B,
      adminQC: Array.isArray(saved.adminQC) ? saved.adminQC : defaults.adminQC,
      adminCategories: Array.isArray(saved.adminCategories) ? saved.adminCategories : defaults.adminCategories,
      adminSettings: saved.adminSettings && typeof saved.adminSettings === "object" ? { ...defaults.adminSettings, ...saved.adminSettings } : defaults.adminSettings,
      likedVideos: Array.isArray(saved.likedVideos) ? saved.likedVideos : [],
      following: Array.isArray(saved.following) ? saved.following : [],
      orders: Array.isArray(saved.orders) ? saved.orders : [],
      productRatings: Array.isArray(saved.productRatings) ? saved.productRatings : [],
      auctionBids: Array.isArray(saved.auctionBids) ? saved.auctionBids.filter((bid) =>
        bid && typeof bid.lotId === "string" && Number.isFinite(Number(bid.amount))
      ) : [],
      activity: Array.isArray(saved.activity) ? saved.activity : [],
      activityCount: Number(saved.activityCount) || (Array.isArray(saved.activity) ? saved.activity.length : 0),
      scores: saved.scores && typeof saved.scores === "object" ? saved.scores : {},
      inventory: saved.inventory && typeof saved.inventory === "object" ? saved.inventory : {},
      accounts,
      auth: null
    };
  } catch (error) {
    console.error("Data AgriSea tersimpan tidak dapat dibaca.", error);
    window.setTimeout(() => showToast("Data tersimpan tidak dapat dibaca. Sesi dimulai ulang."), 0);
    return defaults;
  }
}

function saveState() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({ ...state, auth: null }));
    return true;
  } catch (error) {
    console.error("Data AgriSea tidak dapat disimpan.", error);
    showToast("Penyimpanan browser tidak tersedia; perubahan hanya berlaku sementara.");
    return false;
  }
}

function openUploadedMediaDatabase() {
  if (!window.indexedDB) return Promise.reject(new Error("Penyimpanan media browser tidak tersedia."));
  if (!uploadedMediaDatabasePromise) {
    uploadedMediaDatabasePromise = new Promise((resolve, reject) => {
      const request = window.indexedDB.open("agrisea-uploaded-product-media", 1);
      request.onupgradeneeded = () => {
        const database = request.result;
        if (!database.objectStoreNames.contains("media")) {
          database.createObjectStore("media", { keyPath: "id" });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => {
        uploadedMediaDatabasePromise = null;
        reject(request.error || new Error("Database media produk tidak dapat dibuka."));
      };
      request.onblocked = () => {
        uploadedMediaDatabasePromise = null;
        reject(new Error("Database media produk sedang digunakan oleh tab lain."));
      };
    });
  }
  return uploadedMediaDatabasePromise;
}

function saveUploadedMedia(records) {
  return openUploadedMediaDatabase().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("media", "readwrite");
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error || new Error("Media produk tidak dapat disimpan."));
    transaction.onabort = () => reject(transaction.error || new Error("Penyimpanan media produk dibatalkan."));
    const store = transaction.objectStore("media");
    records.forEach((record) => store.put(record));
  }));
}

function readUploadedMedia(mediaIds) {
  return openUploadedMediaDatabase().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("media", "readonly");
    const records = [];
    transaction.oncomplete = () => resolve(records);
    transaction.onerror = () => reject(transaction.error || new Error("Media produk tidak dapat dibaca."));
    transaction.onabort = () => reject(transaction.error || new Error("Pembacaan media produk dibatalkan."));
    const store = transaction.objectStore("media");
    mediaIds.forEach((id) => {
      const request = store.get(id);
      request.onsuccess = () => {
        if (request.result) records.push(request.result);
      };
    });
  }));
}

function deleteUploadedMedia(mediaIds) {
  return openUploadedMediaDatabase().then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("media", "readwrite");
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error || new Error("Media produk tidak dapat dihapus."));
    transaction.onabort = () => reject(transaction.error || new Error("Penghapusan media produk dibatalkan."));
    const store = transaction.objectStore("media");
    mediaIds.forEach((id) => store.delete(id));
  }));
}

async function restoreUploadedMedia() {
  const mediaIds = [...new Set([
    ...state.extraProducts
      .flatMap((product) => [product.imageMediaId, product.videoMediaId]),
    ...(state.extraVideos || []).map((video) => video.videoMediaId)
  ]
    .filter((id) => typeof id === "string" && id))];
  if (!mediaIds.length) return false;
  const records = await readUploadedMedia(mediaIds);
  records.forEach((record) => {
    if (record.blob instanceof Blob) uploadedMediaUrls.set(record.id, URL.createObjectURL(record.blob));
  });
  if (records.length !== mediaIds.length) {
    console.error("Sebagian media produk tersimpan tidak ditemukan.", { expected: mediaIds.length, found: records.length });
    showToast("Sebagian foto atau video produk tidak dapat dimuat.");
  }
  return records.length > 0;
}

function productImageUrl(product) {
  return (product.imageMediaId && uploadedMediaUrls.get(product.imageMediaId)) ||
    product.image || imageAssets.sellerProductPlaceholder;
}

function productVideoUrl(product) {
  return product.video || (product.videoMediaId && uploadedMediaUrls.get(product.videoMediaId)) || "";
}

function revokeUploadedMediaUrls(mediaIds) {
  mediaIds.forEach((id) => {
    const url = uploadedMediaUrls.get(id);
    if (url) URL.revokeObjectURL(url);
    uploadedMediaUrls.delete(id);
  });
}

function allProducts() {
  const catalog = products.concat(state.extraProducts);
  return catalog.map((product) => {
    const qcRecord = state.adminQC.find((item) => item.productId === product.id) ||
      state.adminQC.find((item) => !item.productId && item.product.toLocaleLowerCase("id-ID") === product.name.toLocaleLowerCase("id-ID"));
    const override = state.adminProductOverrides[product.id] || {};
    const qcStatus = qcRecord?.status || product.qcStatus || "Lolos QC";
    if ((qcRecord && qcRecord.status === "Tidak Lolos QC") ||
      (qcRecord && qcRecord.status === "Menunggu Pemeriksaan") ||
      qcStatus !== "Lolos QC" || product.active === false || override.active === false) return null;
    return state.adminDeletedProducts.includes(product.id) ? null : {
      ...product,
      ...override,
      grade: product.grade || ({ 0: "A", 1: "B", 2: "C" }[Number(String(product.id).replace(/\D/g, "")) % 3] || "A"),
      wholesaleTiers: product.wholesaleTiers || [
        { min: 1, max: 4, price: Math.round(product.price * 0.96) },
        { min: 5, max: 19, price: Math.round(product.price * 0.88) },
        { min: 20, max: 49, price: Math.round(product.price * 0.82) },
        { min: 50, max: null, price: null }
      ],
      moq: product.moq || 5,
      harvestDate: product.harvestDate || "",
      freshness: product.freshness || "Segar",
      qcStatus,
      stock: state.inventory[product.id] === undefined
        ? (state.adminProductOverrides[product.id]?.stock ?? product.stock)
        : Number(state.inventory[product.id]) || 0
    };
  }).filter(Boolean);
}

function findProductRecord(id) {
  return state.extraProducts.find((product) => product.id === id);
}

function productQcRecord(product) {
  return state.adminQC.find((item) => item.productId === product.id) ||
    state.adminQC.find((item) => !item.productId && item.product.toLocaleLowerCase("id-ID") === product.name.toLocaleLowerCase("id-ID"));
}

function findProduct(id) {
  return allProducts().find((product) => product.id === id);
}

function productRatingSummary(product) {
  const ratings = state.productRatings.filter((item) => item.productId === product.id && Number.isInteger(item.rating) && item.rating >= 1 && item.rating <= 5);
  return {
    average: ratings.length
      ? ratings.reduce((sum, item) => sum + item.rating, 0) / ratings.length
      : Number(product.rating) || 0,
    count: ratings.length
  };
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function recordActivity(message, category, points = 0) {
  const currentVideoId = rankedVideos()[currentVideoIndex]?.video.id;
  state.activity.unshift({ message, category, time: Date.now() });
  state.activity = state.activity.slice(0, 8);
  state.activityCount += 1;
  if (category && points) {
    state.scores[category] = (Number(state.scores[category]) || 0) + points;
  }
  if (currentVideoId) {
    currentVideoIndex = Math.max(0, rankedVideos().findIndex(({ video }) => video.id === currentVideoId));
  }
  saveState();
  renderProfile();
  renderVideosDiscovery();
  renderVideoCatalog();
}

function productCard(product) {
  const videoUrl = productVideoUrl(product);
  const grade = product.grade || "A";
  const quantity = 1;
  const rating = productRatingSummary(product);
  return `<article class="product-card">
    <div class="product-image"><img src="${escapeHtml(productImageUrl(product))}" alt="${escapeHtml(product.name)}" loading="lazy">
      ${videoUrl ? `<span class="product-video-badge">▶ Ada video</span>` : ""}
      <span class="product-grade-badge grade-${escapeHtml(grade)}">Grade ${escapeHtml(grade)}</span>
    </div>
    <div class="product-info">
      <span class="product-category">${escapeHtml(product.category)}</span>
      <h3>${escapeHtml(product.name)}</h3>
      <div class="price">${money(wholesaleUnitPrice(product, quantity))} <small>/ ${escapeHtml(product.unit)}${state.auth?.role === "b2b" ? " · harga grosir" : ""}</small></div>
      <div class="product-meta"><span>${escapeHtml(product.location || "Lokasi belum diisi")}</span><span class="rating">★ ${rating.average.toFixed(1)}${rating.count ? ` (${rating.count})` : ""}</span></div>
      <div class="product-actions">
        <button class="add-btn" data-add-product="${escapeHtml(product.id)}">＋ Keranjang</button>
        <button class="detail-btn" data-detail-product="${escapeHtml(product.id)}">Detail</button>
      </div>
    </div>
  </article>`;
}

function renderProducts() {
  const home = $("#homeProducts");
  const market = $("#marketProducts");
  if (home) home.innerHTML = allProducts().slice(0, 4).map(productCard).join("");
  if (!market) return;

  const query = ($("#productSearch")?.value || "").trim().toLocaleLowerCase("id-ID");
  const sort = $("#sortProducts")?.value || "default";
  let visible = allProducts().filter((product) => {
    const matchesCategory = activeFilter === "Semua" || product.category === activeFilter;
    const haystack = [product.name, product.category, product.seller, product.location].join(" ").toLocaleLowerCase("id-ID");
    return matchesCategory && haystack.includes(query);
  });
  if (sort === "low") visible = visible.sort((a, b) => a.price - b.price);
  if (sort === "high") visible = visible.sort((a, b) => b.price - a.price);
  if (sort === "rating") visible = visible.sort((a, b) => productRatingSummary(b).average - productRatingSummary(a).average);

  $("#productResultCount").textContent = `${visible.length} produk`;
  market.innerHTML = visible.length
    ? visible.map(productCard).join("")
    : `<div class="empty-state"><div class="empty-emoji">🔎</div><h3>Produk tidak ditemukan</h3><p>Coba kata kunci atau kategori lain.</p></div>`;
  $$("#categoryFilters [data-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === activeFilter);
  });
}

function addToCart(productId, quantity = 1) {
  const product = findProduct(productId);
  if (!product) {
    showToast("Produk tidak ditemukan.");
    return;
  }
  const current = Number(state.cart[productId]) || 0;
  const available = Math.max(0, Number(product.stock) || 0);
  if (current >= available) {
    showToast("Stok produk tidak mencukupi.");
    return;
  }
  let requestedQuantity = Math.max(1, Number(quantity) || 1);
  if (state.auth?.role === "b2b") {
    const moq = Number(product.moq) || 5;
    if (requestedQuantity < moq) {
      showToast(`Minimum pembelian Agen untuk produk ini adalah ${moq} ${product.unit}.`);
      requestedQuantity = moq;
    }
  }
  state.cart[productId] = Math.min(available, current + requestedQuantity);
  saveState();
  renderCartCount();
  renderCart();
  renderProfile();
  renderB2BDashboard();
  recordActivity(`Menambahkan ${product.name} ke keranjang`, product.category, 7);
  showToast(`${product.name} ditambahkan ke keranjang.`);
}

function wholesaleUnitPrice(product, quantity) {
  const tiers = product.wholesaleTiers || [];
  if (state.auth?.role !== "b2b") return product.price;
  const tier = tiers.find((item) => quantity >= item.min && (item.max === null || quantity <= item.max));
  if (tier?.price) return tier.price;
  if (tier?.max === null && quantity >= tier.min) return Math.round(product.price * 0.78);
  return product.price;
}

function cartEntries() {
  return Object.entries(state.cart)
    .map(([id, quantity]) => ({ product: findProduct(id), quantity: Number(quantity) }))
    .filter((entry) => entry.product && entry.quantity > 0);
}

function cartTotal() {
  return cartEntries().reduce((total, entry) =>
    total + wholesaleUnitPrice(entry.product, entry.quantity) * entry.quantity, 0);
}

function renderCartCount() {
  const count = cartEntries().reduce((sum, entry) => sum + entry.quantity, 0);
  $$(".cart-count").forEach((element) => { element.textContent = count; });
  $("#profileCartCount").textContent = count;
}

function renderCart() {
  const items = $("#cartItems");
  const summary = $("#cartSummary");
  if (!items || !summary) return;
  const entries = cartEntries();
  if (!entries.length) {
    items.innerHTML = `<div class="empty-state"><div class="empty-emoji">🧺</div><h3>Keranjangmu masih kosong</h3><p>Temukan produk segar pilihan dari supplier lokal.</p><button class="btn btn-green" data-page="marketplace">Mulai Belanja</button></div>`;
    summary.innerHTML = `<h3>Ringkasan Pesanan</h3><p class="muted small">Tambahkan produk untuk melihat ringkasan belanja.</p>`;
    return;
  }
  items.innerHTML = entries.map(({ product, quantity }) => `<article class="cart-row">
    <img src="${escapeHtml(productImageUrl(product))}" alt="${escapeHtml(product.name)}" loading="lazy">
    <div class="cart-row-main"><span class="product-category">${escapeHtml(product.category)}</span><h3>${escapeHtml(product.name)}</h3>
      <div class="price">${money(product.price)} <small>/ ${escapeHtml(product.unit)}</small></div>
      <div class="cart-row-actions"><div class="qty-control">
        <button aria-label="Kurangi jumlah ${escapeHtml(product.name)}" data-cart-change="${escapeHtml(product.id)}" data-delta="-1">−</button>
        <span>${quantity}</span>
        <button aria-label="Tambah jumlah ${escapeHtml(product.name)}" data-cart-change="${escapeHtml(product.id)}" data-delta="1">＋</button>
      </div><button class="remove-btn" data-remove-product="${escapeHtml(product.id)}">Hapus</button></div>
    </div>
  </article>`).join("");
  summary.innerHTML = `<h3>Ringkasan Pesanan</h3>
    <div class="summary-line"><span>${entries.reduce((sum, entry) => sum + entry.quantity, 0)} item</span><strong>${money(cartTotal())}</strong></div>
    <div class="summary-line"><span>Pengiriman</span><strong>Dihitung saat konfirmasi</strong></div>
    <div class="summary-line total"><span>Total sementara</span><strong>${money(cartTotal())}</strong></div>
    <button class="btn btn-green" id="openCheckout">Lanjut Checkout</button>`;
}

function openModal(modal) {
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModals() {
  $$(".modal-backdrop.open").forEach((modal) => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  });
  $("#feedVideo").pause();
  document.body.style.overflow = "";
}

function showProductDetails(productId) {
  const product = findProduct(productId);
  if (!product) return;
  recordActivity(`Melihat ${product.name}`, product.category, 5);
  const videoUrl = productVideoUrl(product);
  const rating = productRatingSummary(product);
  $("#productModalContent").innerHTML = `<img class="modal-product-image" src="${escapeHtml(productImageUrl(product))}" alt="${escapeHtml(product.name)}">
    <p class="eyebrow">${escapeHtml(product.category)}</p><h2 class="modal-product-title">${escapeHtml(product.name)}</h2>
    <span class="product-grade-badge modal-grade grade-${escapeHtml(product.grade || "A")}">Grade ${escapeHtml(product.grade || "A")}</span>
    <div class="price">${money(product.price)} <small>/ ${escapeHtml(product.unit)}</small></div>
    <p class="modal-description">${escapeHtml(product.description || "Produk pilihan dari supplier AgriSea.")}</p>
    ${videoUrl ? `<div class="product-detail-video-wrap"><p class="product-video-title">Video produk</p><video class="product-detail-video" src="${escapeHtml(videoUrl)}" controls playsinline preload="metadata"></video></div>` : ""}
    <div class="modal-meta"><span>📍 ${escapeHtml(product.location || "Lokasi belum diisi")}</span><span>★ ${rating.average.toFixed(1)}${rating.count ? ` (${rating.count} rating)` : ""}</span><span>Stok ${Number(product.stock) || 0}</span></div>
    <div class="modal-add-row"><input id="modalQuantity" type="number" min="1" max="${Math.max(1, Number(product.stock) || 1)}" value="1" aria-label="Jumlah produk"><button class="btn btn-green" data-add-product="${escapeHtml(product.id)}">＋ Tambah ke Keranjang</button></div>`;
  openModal($("#productModal"));
}

function openCheckout() {
  if (!cartEntries().length) {
    showToast("Keranjang masih kosong.");
    return;
  }
  updateCheckoutTotal();
  openModal($("#checkoutModal"));
}

function checkoutRecipe(recipeId) {
  const recipe = dailyRecipes.find((item) => item.id === recipeId);
  if (!recipe) {
    showToast("Menu rekomendasi tidak ditemukan.");
    return;
  }

  const items = recipe.ingredients.map(({ id, quantity }) => ({
    product: findProduct(id),
    quantity
  }));
  const missingProduct = items.find(({ product }) => !product);
  if (missingProduct) {
    console.error(`Produk untuk menu "${recipe.name}" tidak ditemukan.`);
    showToast("Ada bahan menu yang tidak tersedia.");
    renderDailyRecipes();
    return;
  }

  const additions = items.map(({ product, quantity }) => {
    const current = Number(state.cart[product.id]) || 0;
    return {
      product,
      quantity: Math.max(0, quantity - current),
      current
    };
  });
  const unavailable = additions.find(({ product, current, quantity }) =>
    current > Number(product.stock) || current + quantity > Number(product.stock)
  );
  if (unavailable) {
    showToast(`Stok ${unavailable.product.name} tidak mencukupi untuk menu ini.`);
    renderDailyRecipes();
    return;
  }

  additions.filter(({ quantity }) => quantity > 0)
    .forEach(({ product, quantity }) => addToCart(product.id, quantity));
  openCheckout();
}

/* ===== PEMBAYARAN ===== */
const paymentMethods = {
  bca:       { group: "bank",    label: "BCA Virtual Account",     short: "BCA",       prefix: "39012", minutes: 1440 },
  mandiri:   { group: "bank",    label: "Mandiri Virtual Account", short: "Mandiri",   prefix: "89608", minutes: 1440 },
  bri:       { group: "bank",    label: "BRI Virtual Account",     short: "BRI",       prefix: "26215", minutes: 1440 },
  bni:       { group: "bank",    label: "BNI Virtual Account",     short: "BNI",       prefix: "98810", minutes: 1440 },
  qris:      { group: "qris",    label: "QRIS",                    short: "QRIS",      minutes: 15 },
  gopay:     { group: "ewallet", label: "GoPay",                   short: "GoPay",     app: "Gojek",     minutes: 15 },
  ovo:       { group: "ewallet", label: "OVO",                     short: "OVO",       app: "OVO",       minutes: 15 },
  dana:      { group: "ewallet", label: "DANA",                    short: "DANA",      app: "DANA",      minutes: 15 },
  shopeepay: { group: "ewallet", label: "ShopeePay",               short: "ShopeePay", app: "Shopee",    minutes: 15 },
  cod:       { group: "cod",     label: "Bayar di Tempat (COD)",   short: "COD",       minutes: 0 }
};
const paidStatuses = ["Pembayaran Berhasil","Pesanan Diproses","Sedang Diproses","Produk Dikemas","Dalam Pengiriman","Pesanan Diterima","Transaksi Selesai","Selesai"];
let paymentTimer = null;

function orderPaymentKey(order) {
  if (order.paymentKey && paymentMethods[order.paymentKey]) return order.paymentKey;
  const text = String(order.paymentMethod || "").toLowerCase();
  if (text.includes("transfer")) return "bca";
  if (text.includes("wallet")) return "qris";
  return "cod";
}

function shippingCostFor(value) {
  const option = $$("#checkoutShipping option").find((item) => item.value === value);
  return Number(option?.dataset.cost || 0);
}

function updateCheckoutTotal() {
  const totalBox = $("#checkoutTotal");
  if (!totalBox) return;
  const subtotal = cartTotal();
  const shipping = Number($("#checkoutShipping")?.selectedOptions?.[0]?.dataset.cost || 0);
  totalBox.innerHTML = `<div class="summary-line"><span>Subtotal produk</span><strong>${money(subtotal)}</strong></div>
    <div class="summary-line"><span>Ongkos kirim</span><strong>${shipping ? money(shipping) : "Gratis"}</strong></div>
    <div class="summary-line total"><span>Total bayar</span><strong>${money(subtotal + shipping)}</strong></div>`;
}

function applyPaymentMethod(order, key) {
  const method = paymentMethods[key] || paymentMethods.cod;
  const now = Date.now();
  order.paymentKey = key;
  order.paymentMethod = method.label;
  order.paymentDeadline = method.minutes ? now + method.minutes * 60000 : null;
  order.vaNumber = method.group === "bank"
    ? method.prefix + String(order.phone || "").replace(/\D/g, "").slice(-8).padStart(8, "0") + String(now).slice(-3)
    : "";
  if (method.group === "cod") {
    order.status = "Pesanan Diproses";
    order.paymentStatus = "Bayar saat barang diterima";
  } else {
    order.status = "Menunggu Pembayaran";
    order.paymentStatus = "Belum dibayar";
  }
}

function restoreOrderStock(order) {
  if (order.stockRestored) return;
  (order.items || []).forEach((item) => {
    const product = findProduct(item.productId);
    if (product) state.inventory[item.productId] = Number(product.stock) + Number(item.quantity || 0);
  });
  order.stockRestored = true;
}

function cancelOrder(order, reason) {
  order.status = "Dibatalkan";
  order.paymentStatus = order.paymentStatus === "Lunas" ? "Lunas (perlu refund)" : "Tidak dibayar";
  order.cancelReason = reason;
  order.cancelledAt = Date.now();
  restoreOrderStock(order);
}

function expireOverdueOrders() {
  let changed = false;
  state.orders.forEach((order) => {
    if (order.status === "Menunggu Pembayaran" && order.paymentDeadline && order.paymentDeadline <= Date.now()) {
      cancelOrder(order, "Batas waktu pembayaran habis");
      changed = true;
    }
  });
  if (changed) saveState();
}

function formatCountdown(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return [hours, minutes, seconds].map((part) => String(part).padStart(2, "0")).join(":");
}

function paymentOptionsHtml(selectedKey) {
  const groups = { bank: "Transfer Bank (Virtual Account)", qris: "QRIS & E-Wallet", ewallet: "QRIS & E-Wallet", cod: "Lainnya" };
  const order = ["bank", "qris", "cod"];
  return order.map((group) => {
    const keys = Object.keys(paymentMethods).filter((key) => (groups[paymentMethods[key].group] === groups[group]));
    return `<optgroup label="${escapeHtml(groups[group])}">${keys.map((key) => `<option value="${key}"${key === selectedKey ? " selected" : ""}>${escapeHtml(paymentMethods[key].label)}</option>`).join("")}</optgroup>`;
  }).join("");
}

function paymentInstructionHtml(order, key) {
  const method = paymentMethods[key];
  const amountRow = `<div class="payment-amount"><span>Total yang harus dibayar</span><div><strong>${money(order.total)}</strong><button class="mini-action" data-copy-text="${Number(order.total)}">Salin</button></div></div>`;
  if (method.group !== "cod") {
    return `${amountRow}
      <div class="payment-cod-box"><strong>Pembayaran online belum tersedia</strong><p>Jangan lakukan transfer atau scan kode pembayaran. Pesanan dan statusnya hanya dicatat pada browser ini.</p></div>`;
  }
  return `${amountRow}
    <div class="payment-cod-box"><strong>Nominal pesanan ${money(order.total)}</strong><p>Pesanan dan statusnya hanya dicatat pada browser ini. Informasi tidak diteruskan ke penjual dan pembayaran tidak diproses.</p></div>
    <ol class="payment-steps">
      <li>Penjual mengemas pesanan.</li>
      <li>${order.shippingMethod === "Ambil sendiri" ? "Kamu mendapat kabar saat pesanan siap diambil." : "Kurir mengantar ke alamat tujuan."}</li>
      <li>Periksa barang, lalu bayar tunai ${money(order.total)}.</li>
    </ol>`;
}

function renderPayment() {
  const container = $("#paymentContent");
  if (!container) return;
  window.clearInterval(paymentTimer);
  paymentTimer = null;
  const order = state.orders.find((item) => item.id === state.activePaymentOrderId && item.customerEmail === state.auth?.email);
  if (!order) {
    container.innerHTML = `<div class="empty-state"><div class="empty-emoji">🧾</div><h3>Belum ada tagihan</h3><p>Buat pesanan dari keranjang untuk melihat halaman pembayaran.</p><button class="btn btn-green" data-page="cart">Ke Keranjang</button></div>`;
    return;
  }
  const key = orderPaymentKey(order);
  const method = paymentMethods[key];
  const dashboardPage = order.type === "B2B" ? "b2b" : "profile";
  const isWaiting = order.status === "Menunggu Pembayaran";
  const isCancelled = order.status === "Dibatalkan";
  const isCod = method.group === "cod" && !isCancelled && order.paymentStatus !== "Lunas";
  const isPaid = !isWaiting && !isCancelled && !isCod;

  let head;
  if (isWaiting) {
    head = `<div class="payment-status waiting"><div><p class="eyebrow">STATUS PESANAN</p><h2>${escapeHtml(method.label)}</h2><small>Pesanan ${escapeHtml(order.id)} · dicatat pada browser ini</small></div><div class="payment-deadline"><span>Batas waktu lokal</span><strong id="paymentCountdown">${formatCountdown(order.paymentDeadline - Date.now())}</strong><small>${new Date(order.paymentDeadline).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })}</small></div></div>`;
  } else if (isCancelled) {
    head = `<div class="payment-status cancelled"><div class="payment-result-icon">✕</div><div><p class="eyebrow">PESANAN DIBATALKAN</p><h2>${escapeHtml(order.id)}</h2><small>${escapeHtml(order.cancelReason || "Pesanan dibatalkan.")}</small></div></div>`;
  } else if (isCod) {
    head = `<div class="payment-status cod"><div class="payment-result-icon">✓</div><div><p class="eyebrow">PESANAN TERCATAT LOKAL</p><h2>Bayar di Tempat (COD)</h2><small>Pesanan ${escapeHtml(order.id)} · status: ${escapeHtml(order.status)}</small></div></div>`;
  } else {
    head = `<div class="payment-status success"><div class="payment-result-icon">✓</div><div><p class="eyebrow">STATUS DICATAT LUNAS</p><h2>${money(order.total)}</h2><small>Status pembayaran ditandai pada browser ini dan belum diverifikasi oleh penyedia pembayaran.</small></div></div>`;
  }

  let body = "";
  if (isWaiting || isCod) body = paymentInstructionHtml(order, key);
  if (isPaid) body = `<p class="muted">Status pembayaran hanya dicatat pada browser ini. Transaksi tidak diproses dan pesanan tidak diteruskan ke penjual.</p>`;
  if (isCancelled) body = `<p class="muted">Stok produk sudah dikembalikan. Kamu bisa memesan ulang kapan saja dari keranjang.</p>`;

  let actions = "";
  if (isWaiting) {
    actions = `<button class="btn btn-green" data-payment-confirm="${escapeHtml(order.id)}">Tandai Sudah Dibayar</button>
      <label class="payment-change">Ganti metode<select data-payment-change="${escapeHtml(order.id)}">${paymentOptionsHtml(key)}</select></label>
      <button class="btn btn-light" data-payment-cancel="${escapeHtml(order.id)}">Batalkan Pesanan</button>`;
  } else if (isCod) {
    actions = `<button class="btn btn-green" data-page="${dashboardPage}">Lihat Pesanan Saya</button>${order.status === "Pesanan Diproses" ? `<button class="btn btn-light" data-payment-cancel="${escapeHtml(order.id)}">Batalkan Pesanan</button>` : ""}`;
  } else {
    actions = `<button class="btn btn-green" data-page="${dashboardPage}">Lihat Pesanan Saya</button><button class="btn btn-light" data-page="marketplace">Belanja Lagi</button>`;
  }

  const itemRows = (order.items || []).map((item) => {
    const product = findProduct(item.productId);
    const name = product ? product.name : "Produk AgriSea";
    const unitPrice = Number(item.unitPrice) || Number(product?.price) || 0;
    return `<div class="payment-item"><span>${escapeHtml(name)} <small>× ${Number(item.quantity) || 0}</small></span><b>${money(unitPrice * (Number(item.quantity) || 0))}</b></div>`;
  }).join("");
  const subtotal = Number(order.subtotal ?? (order.total - (order.shippingCost || 0)));

  container.innerHTML = `<div class="payment-layout">
    <section class="panel payment-main">${head}<div class="payment-body">${body}</div><div class="payment-actions">${actions}</div></section>
    <aside class="summary-card payment-summary">
      <h3>Ringkasan Pesanan</h3>
      <div class="payment-items">${itemRows}</div>
      <div class="summary-line"><span>Subtotal</span><strong>${money(subtotal)}</strong></div>
      <div class="summary-line"><span>Ongkir (${escapeHtml(order.shippingMethod || "Regular")})</span><strong>${order.shippingCost ? money(order.shippingCost) : "Gratis"}</strong></div>
      <div class="summary-line total"><span>Total</span><strong>${money(order.total)}</strong></div>
      <div class="payment-recipient"><strong>${escapeHtml(order.recipientName || "-")}</strong><span>${escapeHtml(order.phone || "-")}</span><span>${escapeHtml(order.address || "-")}</span></div>
    </aside>
  </div>`;

  if (isWaiting) {
    paymentTimer = window.setInterval(() => {
      const left = order.paymentDeadline - Date.now();
      const countdown = $("#paymentCountdown");
      if (countdown) countdown.textContent = formatCountdown(left);
      if (left <= 0) {
        expireOverdueOrders();
        renderAll();
        showToast("Batas waktu pembayaran habis. Pesanan dibatalkan.");
      }
    }, 1000);
  }
}

function openPayment(orderId) {
  state.activePaymentOrderId = orderId;
  saveState();
  renderPayment();
  navigate("payment");
}

function copyText(text) {
  const done = () => showToast("Disalin ke clipboard.");
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => showToast(`Salin manual: ${text}`));
  } else {
    showToast(`Salin manual: ${text}`);
  }
}

function orderStatusChip(order) {
  return `<span class="order-status-chip ${statusClass(order.status)}">${escapeHtml(order.status || "Menunggu Pembayaran")}</span>`;
}

function orderPaymentButton(order) {
  return order.status === "Menunggu Pembayaran"
    ? `<button class="mini-action pay" data-open-payment="${escapeHtml(order.id)}">Bayar</button>`
    : `<button class="mini-action" data-open-payment="${escapeHtml(order.id)}">Detail</button>`;
}

function orderRatingControls(order) {
  const deliveredStatuses = ["Pesanan Diterima", "Transaksi Selesai", "Selesai"];
  const canConfirmReceipt = order.status === "Dalam Pengiriman";
  if (!canConfirmReceipt && !deliveredStatuses.includes(order.status)) return "";

  const ratingItems = deliveredStatuses.includes(order.status)
    ? (order.items || []).map((item) => {
      const product = findProduct(item.productId);
      if (!product) return "";
      const existing = state.productRatings.find((rating) =>
        rating.orderId === order.id && rating.productId === item.productId && rating.customerEmail === order.customerEmail
      );
      if (existing) {
        return `<div class="order-rating-item"><span>${escapeHtml(product.name)}</span><span class="rating-submitted">Rating Anda: <b>★ ${existing.rating}/5</b></span></div>`;
      }
      return `<div class="order-rating-item"><span>${escapeHtml(product.name)}</span><div class="rating-control" data-rating-control data-order-id="${escapeHtml(order.id)}" data-product-id="${escapeHtml(item.productId)}" data-selected="">
        <div class="rating-stars" role="group" aria-label="Pilih rating untuk ${escapeHtml(product.name)}">${[1, 2, 3, 4, 5].map((score) => `<button class="rating-star" type="button" data-rating-score="${score}" aria-label="${score} dari 5 bintang" aria-pressed="false">★</button>`).join("")}</div>
        <button class="mini-action rating-submit" type="button" data-submit-rating disabled>Kirim rating</button>
      </div></div>`;
    }).join("")
    : "";

  return `<div class="order-rating-list">${canConfirmReceipt
    ? `<button class="mini-action confirm-receipt" type="button" data-confirm-receipt="${escapeHtml(order.id)}">Pesanan sudah sampai</button>`
    : `<strong>Beri rating produk yang diterima</strong>${ratingItems || `<span class="muted small">Tidak ada produk untuk diberi rating.</span>`}`
  }</div>`;
}

function renderB2BDashboard() {
  const profile = state.auth?.b2bProfile || {};
  const record = state.adminB2B.find((item) => item.email === state.auth?.email);
  const status = record?.status || profile.status || "Menunggu";
  const banner = $("#b2bStatusBanner");
  if (banner) {
    banner.className = `b2b-status-banner ${status === "Terverifikasi" ? "verified" : status === "Ditolak" ? "rejected" : ""}`;
    banner.querySelector("strong").textContent = status === "Terverifikasi"
      ? "Akun Agen terverifikasi"
      : status === "Ditolak" ? "Pendaftaran ditolak" : "Menunggu verifikasi admin";
  }
  const orders = state.orders.filter((order) => order.customerEmail === state.auth?.email && order.type === "B2B").slice().reverse();
  $("#b2bOrderCount").textContent = orders.length;
  $("#b2bSpendCount").textContent = money(orders.reduce((sum, order) => sum + Number(order.total || 0), 0));
  $("#b2bRepeatCount").textContent = state.repeatOrders.filter((item) => item === state.auth?.email).length;
  $("#b2bWelcome").textContent = `Selamat datang, ${state.auth?.businessName || "Agen"}. Halaman Agen membantu Anda membeli pasokan dalam jumlah besar, mengakses harga bertingkat, mengajukan penawaran, dan memesan kembali kebutuhan usaha.`;
  $("#b2bProfileDetails").innerHTML = [
    ["Pemilik", profile.owner || record?.owner || "-"],
    ["Jenis usaha", profile.type || record?.type || "-"],
    ["Alamat", profile.address || record?.address || "-"],
    ["Telepon", profile.phone || record?.phone || "-"],
    ["Dokumen", profile.documents || record?.document || "-"]
  ].map(([label,value]) => `<div class="activity-item"><strong>${escapeHtml(label)}</strong><span>${escapeHtml(value)}</span></div>`).join("");
  $("#b2bOrderList").innerHTML = orders.length
    ? orders.map((order) => `<div class="activity-item customer-order"><div><strong>${escapeHtml(order.id)}</strong><small>${new Date(order.createdAt).toLocaleDateString("id-ID")} · ${escapeHtml(paymentMethods[orderPaymentKey(order)].label)}</small>${orderStatusChip(order)}</div><b>${money(order.total)}</b>${orderPaymentButton(order)}<button class="mini-action" data-repeat-order="${escapeHtml(order.id)}">Pesan ulang</button>${orderRatingControls(order)}</div>`).join("")
    : `<p class="muted small">Belum ada pesanan bisnis.</p>`;
}

function renderProfile() {
  const profileName = state.profileName || "Pengguna AgriSea";
  const nameElement = $("#page-profile .profile-main h2");
  if (nameElement) nameElement.textContent = profileName;
  const handle = $("#page-profile .profile-main p");
  if (handle) handle.textContent = `${state.auth?.email || `@${profileName.toLocaleLowerCase("id-ID").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "")}`} · Pembeli`;
  $("#profileLikedCount").textContent = state.likedVideos.length;
  const customerOrders = state.auth?.role === "customer"
    ? state.orders.filter((order) => order.customerEmail === state.auth.email).slice().reverse()
    : [];
  $("#profileOrderCount").textContent = customerOrders.length;

  const categoryScores = { ...state.scores };
  cartEntries().forEach(({ product, quantity }) => {
    categoryScores[product.category] = (categoryScores[product.category] || 0) + quantity;
  });
  const preferences = Object.entries(categoryScores).sort((a, b) => b[1] - a[1]).slice(0, 4);
  $("#preferenceList").innerHTML = preferences.length
    ? preferences.map(([category, score]) => `<div class="preference-item"><span>${escapeHtml(category)}</span><b>${score} aktivitas</b></div>`).join("")
    : `<p class="muted small">Preferensi akan muncul setelah kamu berinteraksi dengan produk atau video.</p>`;
  $("#profileActivity").innerHTML = state.activity.length
    ? state.activity.slice(0, 5).map((activity) => `<div class="activity-item"><span>•</span><span>${escapeHtml(activity.message)}</span></div>`).join("")
    : `<p class="muted small">Belum ada aktivitas. Mulai jelajahi produk dan video AgriSea.</p>`;
  $("#customerOrderList").innerHTML = customerOrders.length
    ? customerOrders.map((order) => {
      const itemSummary = (order.items || []).map((item) => {
        const product = findProduct(item.productId);
        return product ? `${escapeHtml(product.name)} × ${Number(item.quantity) || 0}` : "";
      }).filter(Boolean).join(", ");
      const date = new Date(order.createdAt).toLocaleDateString("id-ID", { dateStyle: "medium" });
      return `<div class="activity-item customer-order"><div><strong>Pesanan ${escapeHtml(order.id)}</strong><small>${escapeHtml(itemSummary)} · ${date} · ${escapeHtml(paymentMethods[orderPaymentKey(order)].label)}</small>${orderStatusChip(order)}</div><b>${money(order.total)}</b>${orderPaymentButton(order)}${orderRatingControls(order)}</div>`;
    }).join("")
    : `<p class="muted small">Belum ada pesanan untuk akun ini.</p>`;
}

function renderSellerDashboard() {
  const sellerEmail = state.auth?.role === "seller" ? state.auth.email : "";
  const sellerProducts = state.extraProducts.map((product) => (
    state.inventory[product.id] === undefined ? product : { ...product, stock:Number(state.inventory[product.id]) || 0 }
  )).filter((product) => product.sellerEmail === sellerEmail && sellerEmail);
  const sellerProductIds = new Set(sellerProducts.map((product) => product.id));
  const sellerOrders = state.orders.filter((order) => (order.items || []).some((item) => sellerProductIds.has(item.productId)));
  const sellerRevenue = sellerOrders.reduce((total, order) => total + (order.items || []).reduce((subtotal, item) => {
    const product = findProduct(item.productId);
    return product && sellerProductIds.has(product.id)
      ? subtotal + product.price * (Number(item.quantity) || 0)
      : subtotal;
  }, 0), 0);
  $("#sellerWelcome").textContent = state.auth?.role === "seller"
    ? `Selamat datang, ${state.auth.storeName}. Kelola produk dan pesanan toko Anda.`
    : "Login sebagai seller untuk melihat dashboard toko.";
  $("#sellerProductCount").textContent = sellerProducts.length;
  $("#sellerOrderCount").textContent = sellerOrders.length;
  $("#sellerRevenue").textContent = money(sellerRevenue);
  $("#sellerProcessingCount").textContent = sellerOrders.filter((order) => ["Pembayaran Berhasil","Sedang Diproses","Produk Dikemas","Dalam Pengiriman"].includes(order.status)).length;
  $("#sellerCompletedCount").textContent = sellerOrders.filter((order) => ["Pesanan Diterima","Transaksi Selesai","Selesai"].includes(order.status)).length;
  $("#sellerLowStockCount").textContent = sellerProducts.filter((product) => Number(product.stock) <= 20).length;
  $("#sellerProductList").innerHTML = sellerProducts.length
    ? sellerProducts.map((product) => {
      const status = productQcRecord(product)?.status || product.qcStatus || "Lolos QC";
      const statusLabel = status === "Lolos QC"
        ? product.active === false ? "Dinonaktifkan admin" : "Tampil di marketplace"
        : status === "Tidak Lolos QC" ? "Perlu perbaikan" : "Menunggu validasi";
      return `<div class="seller-product-row"><div><strong>${escapeHtml(product.name)}</strong><small>${escapeHtml(product.category)} · Grade ${escapeHtml(product.grade || "A")} · ${money(product.price)} / ${escapeHtml(product.unit)} · MOQ ${product.moq || 5}</small></div><div class="seller-row-actions"><button data-seller-edit="${escapeHtml(product.id)}">Edit</button><button data-seller-delete="${escapeHtml(product.id)}">Hapus</button><span class="admin-status ${statusClass(status)}">${statusLabel}</span></div></div>`;
    }).join("")
    : `<p class="muted small">Produk toko Anda akan muncul di sini setelah ditambahkan.</p>`;
  $("#sellerOrderList").innerHTML = sellerOrders.length
    ? sellerOrders.map((order) => `<div class="seller-product-row"><div><strong>${escapeHtml(order.id)}</strong><small>${order.type || "B2C"} · ${money(order.total || 0)} · ${order.status || "Menunggu Pembayaran"}</small></div><select class="seller-order-status" data-seller-order-status="${escapeHtml(order.id)}"><option>Menunggu Pembayaran</option><option>Pembayaran Berhasil</option><option>Pesanan Diproses</option><option>Produk Dikemas</option><option>Dalam Pengiriman</option><option>Pesanan Diterima</option><option>Transaksi Selesai</option><option>Dibatalkan</option></select></div>`).join("")
    : `<p class="muted small">Belum ada pesanan untuk produk toko Anda.</p>`;
  sellerOrders.forEach((order) => {
    const select = $(`[data-seller-order-status="${CSS.escape(order.id)}"]`);
    if (select) select.value = order.status || "Menunggu Pembayaran";
  });
}

function renderAdminDashboard() {
  if (!$("#adminStatGrid")) return;
  const productList = state.extraProducts;
  const publishedProducts = allProducts();
  const pendingProducts = productList.filter((product) => product.qcStatus === "Menunggu Pemeriksaan").length;
  const rejectedProducts = productList.filter((product) => product.qcStatus === "Tidak Lolos QC").length;
  const sellers = new Set(productList.map((product) => product.sellerId).filter(Boolean)).size;
  const lowStock = productList.filter((product) => Number(product.stock) <= 20).length;
  const disabledProducts = productList.filter((product) => product.active === false).length;
  const stats = [
    ["▦", "Produk tayang", String(publishedProducts.length), "Lolos QC dan aktif", "stat-green"],
    ["◷", "Menunggu validasi", String(pendingProducts), "Perlu ditinjau admin", "stat-orange"],
    ["×", "Tidak lolos QC", String(rejectedProducts), "Menunggu perbaikan seller", "stat-purple"],
    ["♙", "Seller aktif", String(sellers), "Memiliki produk terdaftar", "stat-blue"],
    ["!", "Stok menipis", String(lowStock), "Stok 20 satuan atau kurang", "stat-orange"],
    ["⊘", "Produk nonaktif", String(disabledProducts), "Dinonaktifkan administrator", "stat-blue"]
  ];
  $("#adminStatGrid").innerHTML = stats.map(([icon,label,value,detail,theme]) => `<article class="admin-stat-card"><div class="admin-stat-icon ${theme}">${icon}</div><div><span>${label}</span><strong>${value}</strong><small>${detail}</small></div></article>`).join("");
  renderSalesChart("daily");
  renderCategoryChart();
  renderAdminRecentOrders();
  renderAdminPendingB2B();
  renderPartners();
  renderAdminProducts();
  renderCategories();
  renderAdminOrders();
  renderTransactions();
  renderB2B();
  renderQC();
  const pendingProductCount = state.adminQC.filter((item) => item.status === "Menunggu Pemeriksaan").length;
  if ($("#productQcPendingCount")) $("#productQcPendingCount").textContent = `${pendingProductCount} menunggu`;
  if ($("#adminNotificationCount")) $("#adminNotificationCount").textContent = String(pendingProductCount);
  renderReports();
  updateAdminDate();
  const settingsForm = $("#adminSettingsForm");
  if (settingsForm) {
    settingsForm.elements.adminName.value = state.adminSettings.adminName;
    settingsForm.elements.adminEmail.value = state.adminSettings.adminEmail;
    settingsForm.elements.commission.value = state.adminSettings.commission;
    settingsForm.elements.orderStatus.value = state.adminSettings.orderStatus;
    settingsForm.elements.notifications.checked = state.adminSettings.notifications;
    settingsForm.elements.b2bOnly.checked = state.adminSettings.b2bOnly;
  }
}

function normalizedAdminOrders() {
  return state.orders.map((order) => ({
    ...order,
    status: order.status || "Menunggu Pembayaran",
    type: order.type || "B2C",
    customerName: order.customerName || order.customerEmail?.split("@")[0] || "Customer"
  }));
}

function updateAdminDate() {
  const dateElement = $("#adminCurrentDate");
  if (!dateElement) return;
  dateElement.textContent = new Intl.DateTimeFormat("id-ID", { weekday:"short", day:"numeric", month:"short", year:"numeric", hour:"2-digit", minute:"2-digit" }).format(new Date());
}

function renderSalesChart(period) {
  const chart = $("#salesLineChart");
  if (!chart) return;
  chart.innerHTML = `<p class="admin-empty">Grafik akan tampil setelah ada transaksi.</p>`;
}

function renderCategoryChart() {
  const chart = $("#categoryChart");
  if (!chart) return;
  const productsByCategory = categories.map((category) => ({
    category,
    count: allProducts().filter((product) => product.category === category).length
  }));
  const total = productsByCategory.reduce((sum, item) => sum + item.count, 0);
  chart.innerHTML = total
    ? productsByCategory.filter((item) => item.count).map(({ category, count }) => {
      const percent = Math.round(count / total * 100);
      return `<div class="category-bar-row"><div><strong>${escapeHtml(category)}</strong><span>${percent}%</span></div><div class="category-bar"><i style="width:${percent * 2.2}%"></i></div></div>`;
    }).join("")
    : `<p class="admin-empty">Belum ada produk yang lolos validasi.</p>`;
}

function statusClass(status) {
  if (["Terverifikasi","Lolos QC","Selesai","Pembayaran Berhasil","Aktif","Pesanan Diterima","Transaksi Selesai"].includes(status)) return "success";
  if (["Ditolak","Tidak Lolos QC","Dibatalkan"].includes(status)) return "danger";
  if (["Perlu Perbaikan","Sedang Diproses","Pesanan Diproses","Produk Dikemas","Dalam Pengiriman","Menunggu Pemeriksaan","Menunggu Pembayaran","Menunggu"].includes(status)) return "warning";
  return "neutral";
}

function renderPartners() {
  const body = $("#partnerTableBody");
  if (!body) return;
  const query = ($("#partnerSearch")?.value || "").toLowerCase();
  const type = $("#partnerTypeFilter")?.value || "Semua";
  const status = $("#partnerStatusFilter")?.value || "Semua";
  const filtered = state.adminPartners.filter((partner) =>
    partner.name.toLowerCase().includes(query) &&
    (type === "Semua" || partner.type === type) &&
    (status === "Semua" || partner.status === status));
  body.innerHTML = filtered.map((partner) => `<tr><td><strong>${partner.id}</strong></td><td><div class="admin-person"><span>${escapeHtml(partner.name[0])}</span><div><strong>${escapeHtml(partner.name)}</strong></div></div></td><td>${partner.type}</td><td>${escapeHtml(partner.location)}</td><td>${escapeHtml(partner.products)}</td><td>${partner.registered}</td><td><span class="admin-status ${statusClass(partner.status)}">${partner.status}</span></td><td><div class="admin-actions"><button data-admin-detail="partner" data-id="${partner.id}" title="Detail">⌕</button><button data-admin-partner-status="${partner.id}" data-status="Terverifikasi" title="Setujui">✓</button><button data-admin-partner-status="${partner.id}" data-status="Ditolak" title="Tolak">×</button></div></td></tr>`).join("") || `<tr><td colspan="8" class="admin-empty">Mitra tidak ditemukan.</td></tr>`;
}

function renderAdminProducts() {
  const body = $("#adminProductTableBody");
  if (!body) return;
  const query = ($("#adminProductSearch")?.value || "").toLowerCase();
  const category = $("#adminProductCategoryFilter")?.value || "Semua";
  const filtered = state.extraProducts.filter((product) => {
    const override = state.adminProductOverrides[product.id] || {};
    return (!category || category === "Semua" || product.category === category) &&
      `${product.name} ${product.seller}`.toLowerCase().includes(query) &&
      override.deleted !== true &&
      !state.adminDeletedProducts.includes(product.id);
  });
  body.innerHTML = filtered.map((product) => {
    const override = state.adminProductOverrides[product.id] || {};
    const active = override.active === undefined ? product.active !== false : override.active !== false;
    const qc = override.qc || productQcRecord(product)?.status || product.qcStatus || "Lolos QC";
    return `<tr><td><div class="admin-product-cell"><img src="${escapeHtml(productImageUrl(product))}" alt=""><div><strong>${escapeHtml(product.name)}</strong><small>Grade ${escapeHtml(product.grade || "A")}</small></div></div></td><td>${escapeHtml(product.category)}</td><td>${escapeHtml(product.seller)}</td><td>${money(product.price)}</td><td>${money(Math.round(product.price * 0.82))}</td><td>${override.stock ?? product.stock} ${escapeHtml(product.unit)}</td><td><span class="admin-status ${statusClass(qc)}">${qc}</span></td><td><button class="admin-toggle ${active ? "on":""}" data-admin-product-active="${product.id}" aria-label="Ubah status produk"><i></i></button></td><td><div class="admin-actions"><button data-admin-detail="product" data-id="${product.id}">⌕</button><button data-admin-product-edit="${product.id}">✎</button><button data-admin-product-delete="${product.id}">⌫</button></div></td></tr>`;
  }).join("") || `<tr><td colspan="9" class="admin-empty">Produk tidak ditemukan.</td></tr>`;
}

function renderCategories() {
  const grid = $("#adminCategoryGrid");
  if (!grid) return;
  const colors = ["#dff3eb","#e8eff7","#fff1d8","#f1e8f4","#dceee9"];
  grid.innerHTML = state.adminCategories.map((category, index) => {
    const count = allProducts().filter((product) => product.category === category).length;
    return `<article class="admin-category-card" style="--category-bg:${colors[index % colors.length]}"><span>${["◉","♣","●","◌","◆"][index % 5]}</span><div><strong>${escapeHtml(category)}</strong><small>${count} produk aktif</small></div><button data-admin-category-delete="${escapeHtml(category)}" title="Hapus kategori">⌫</button></article>`;
  }).join("");
}

function renderAdminOrders() {
  const body = $("#adminOrderTableBody");
  if (!body) return;
  const statusFilter = window.activeAdminOrderStatus || "Semua";
  const query = ($("#adminGlobalSearch")?.value || "").toLowerCase();
  const orders = normalizedAdminOrders();
  const filtered = orders.filter((order) => (statusFilter === "Semua" || order.status === statusFilter) && `${order.id} ${order.customerName}`.toLowerCase().includes(query));
  body.innerHTML = filtered.map((order) => {
    const names = (order.items || []).map((item) => findProduct(item.productId)?.name).filter(Boolean).join(", ");
    const quantity = (order.items || []).reduce((sum,item) => sum + Number(item.quantity || 0),0);
    const displayType = order.type === "B2B" ? "Agen" : "B2C";
    return `<tr><td><strong>${order.id}</strong></td><td>${escapeHtml(order.customerName)}</td><td><span class="admin-type ${order.type === "B2B" ? "b2b":""}">${displayType}</span></td><td class="admin-order-products">${escapeHtml(names || "Produk AgriSea")}</td><td>${quantity || "-"}</td><td><strong>${money(order.total || 0)}</strong></td><td>${new Date(order.createdAt).toLocaleDateString("id-ID")}</td><td><span class="admin-status ${statusClass(order.status)}">${order.status}</span></td><td><div class="admin-actions"><button data-admin-detail="order" data-id="${order.id}">⌕</button></div></td></tr>`;
  }).join("") || `<tr><td colspan="9" class="admin-empty">Pesanan tidak ditemukan.</td></tr>`;
}

function renderAdminRecentOrders() {
  const container = $("#adminRecentOrders");
  if (!container) return;
  const recent = normalizedAdminOrders().slice(-3).reverse();
  container.innerHTML = recent.length
    ? recent.map((order) => `<button class="admin-recent-row" data-admin-detail="order" data-id="${order.id}"><span class="admin-order-avatar">${escapeHtml((order.customerName || "A")[0])}</span><div><strong>${escapeHtml(order.customerName || "Customer")}</strong><small>${order.id}</small></div><div class="admin-recent-amount"><strong>${money(order.total || 0)}</strong><small class="admin-status ${statusClass(order.status)}">${order.status}</small></div></button>`).join("")
    : `<p class="admin-empty">Belum ada pesanan.</p>`;
}

function renderAdminPendingB2B() {
  const container = $("#adminPendingB2B");
  if (!container) return;
  const pending = state.adminB2B.filter((item) => item.status !== "Terverifikasi").slice(0,3);
  container.innerHTML = pending.map((item) => `<div class="admin-pending-row"><span class="admin-order-avatar">${escapeHtml(item.business[0])}</span><div><strong>${escapeHtml(item.business)}</strong><small>${escapeHtml(item.type)} · ${item.status}</small></div><button data-admin-b2b-action="${item.id}" data-status="Terverifikasi">Verifikasi</button></div>`).join("") || `<p class="admin-empty">Tidak ada permintaan Agen tertunda.</p>`;
}

function renderB2B() {
  const grid = $("#adminB2BGrid");
  if (!grid) return;
  const query = ($("#b2bSearch")?.value || "").toLowerCase();
  const status = $("#b2bStatusFilter")?.value || "Semua";
  const filtered = state.adminB2B.filter((item) => item.business.toLowerCase().includes(query) && (status === "Semua" || item.status === status));
  const waiting = state.adminB2B.filter((item) => item.status === "Menunggu").length;
  const verified = state.adminB2B.filter((item) => item.status === "Terverifikasi").length;
  const review = state.adminB2B.filter((item) => item.status === "Perlu Perbaikan").length;
  if ($("#b2bVerificationCount")) $("#b2bVerificationCount").textContent = `${waiting} menunggu`;
  if ($("#agentVerificationSummary")) $("#agentVerificationSummary").innerHTML = `
    <article><span class="agent-summary-icon waiting">◷</span><div><strong>${waiting}</strong><small>Menunggu pemeriksaan</small></div></article>
    <article><span class="agent-summary-icon verified">✓</span><div><strong>${verified}</strong><small>Agen terverifikasi</small></div></article>
    <article><span class="agent-summary-icon review">!</span><div><strong>${review}</strong><small>Perlu perbaikan</small></div></article>`;
  grid.innerHTML = filtered.map((item) => `
    <article class="agent-verification-card">
      <div class="agent-verification-card-head">
        <div class="agent-business-avatar">${escapeHtml(item.business[0] || "A")}</div>
        <div class="agent-business-name"><h3>${escapeHtml(item.business)}</h3><p>${escapeHtml(item.owner)} · ${escapeHtml(item.type)}</p></div>
        <span class="admin-status ${statusClass(item.status)}">${item.status}</span>
      </div>
      <dl class="agent-verification-details">
        <div><dt>ID Agen</dt><dd>${escapeHtml(item.id)}</dd></div>
        <div><dt>Telepon</dt><dd>${escapeHtml(item.phone)}</dd></div>
        <div class="agent-address"><dt>Alamat usaha</dt><dd>${escapeHtml(item.address)}</dd></div>
        <div class="agent-document"><dt>Dokumen pendukung</dt><dd><span>▧</span>${escapeHtml(item.document)}</dd></div>
      </dl>
      <div class="agent-verification-actions">
        <button class="agent-doc-button" data-admin-detail="b2b" data-id="${item.id}">Lihat Dokumen</button>
        <button class="agent-revise-button" data-admin-b2b-action="${item.id}" data-status="Perlu Perbaikan">Minta Perbaikan</button>
        <button class="agent-reject-button" data-admin-b2b-action="${item.id}" data-status="Ditolak">Tolak</button>
        <button class="agent-approve-button" data-admin-b2b-action="${item.id}" data-status="Terverifikasi">Setujui Agen</button>
      </div>
    </article>`).join("") || `<div class="admin-empty agent-verification-empty"><strong>Tidak ada Agen</strong><p>Ubah filter pencarian atau status verifikasi.</p></div>`;
}

function renderQC() {
  const body = $("#qcTableBody");
  if (!body) return;
  const status = $("#qcStatusFilter")?.value || "Semua";
  const filtered = state.adminQC.filter((item) => status === "Semua" || item.status === status);
  body.innerHTML = filtered.map((item) => `<tr><td><strong>${escapeHtml(item.product)}</strong></td><td>${escapeHtml(item.partner)}</td><td>${escapeHtml(item.category)}</td><td>${item.date}</td><td>${escapeHtml(item.condition)}</td><td><span class="admin-status ${statusClass(item.status)}">${item.status}</span></td><td><div class="admin-actions"><button data-admin-qc="${item.id}" data-status="Lolos QC" title="Lolos QC">✓</button><button data-admin-qc="${item.id}" data-status="Tidak Lolos QC" title="Tidak lolos">×</button><button data-admin-detail="qc" data-id="${item.id}" title="Catatan">✎</button></div></td></tr>`).join("");
}

function renderTransactions() {
  const container = $("#adminFinanceCards");
  const body = $("#adminTransactionTableBody");
  const orders = normalizedAdminOrders();
  const paidOrders = orders.filter((order) => order.paymentStatus === "Lunas");
  const pendingOrders = orders.filter((order) => order.status === "Menunggu Pembayaran");
  const commissionRate = Number(state.adminSettings.commission) || 5;
  const paidTotal = paidOrders.reduce((sum, order) => sum + Number(order.total || 0), 0);
  const pendingTotal = pendingOrders.reduce((sum, order) => sum + Number(order.total || 0), 0);
  const commission = paidOrders.reduce((sum, order) => sum + Number(order.commission || Number(order.total || 0) * commissionRate / 100), 0);
  if (container) container.innerHTML = [
    ["Pembayaran berhasil", money(paidTotal), `${paidOrders.length} pesanan`],
    ["Menunggu pembayaran", money(pendingTotal), `${pendingOrders.length} pesanan`],
    ["Komisi platform", money(commission), `${commissionRate}% komisi`]
  ].map(([label,value,note]) => `<article class="admin-finance-card"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`).join("");
  if (body) body.innerHTML = orders.length
    ? orders.map((order) => `<tr><td>${escapeHtml(order.transactionId || "-")}</td><td>${escapeHtml(order.id)}</td><td>${escapeHtml(paymentMethods[orderPaymentKey(order)]?.label || "Belum dipilih")}</td><td>${money(order.total || 0)}</td><td>${money(order.commission || 0)}</td><td><span class="admin-status ${statusClass(order.paymentStatus || order.status)}">${escapeHtml(order.paymentStatus || order.status)}</span></td><td>${new Date(order.createdAt).toLocaleDateString("id-ID")}</td></tr>`).join("")
    : `<tr><td colspan="7" class="admin-empty">Belum ada data transaksi.</td></tr>`;
}

function renderReports() {
  const cards = $("#adminReportCards");
  const orders = normalizedAdminOrders();
  const revenue = orders.reduce((sum, order) => sum + Number(order.total || 0), 0);
  const commission = orders.reduce((sum, order) => sum + Number(order.commission || 0), 0);
  if (cards) cards.innerHTML = [
    ["Total omzet", money(revenue), `${orders.length} pesanan`],
    ["Pesanan B2C", String(orders.filter((order) => order.type === "B2C").length), "Jumlah pesanan"],
    ["Pesanan Agen", String(orders.filter((order) => order.type === "B2B").length), "Jumlah pesanan"],
    ["Total komisi", money(commission), "Dari pesanan tercatat"]
  ].map(([label,value,note]) => `<article class="admin-finance-card"><span>${label}</span><strong>${value}</strong><small>${note}</small></article>`).join("");
  const chart = $("#adminReportChart");
  if (chart) chart.innerHTML = `<p class="admin-empty">Grafik akan tampil setelah ada transaksi.</p>`;
  const top = $("#adminTopProducts");
  if (top) top.innerHTML = `<p class="admin-empty">Belum ada data produk terjual.</p>`;
}

function renderAuthUI() {
  const button = $("#authActionBtn");
  const mobileLogout = $("#mobileLogoutBtn");
  const dashboardButton = $("#dashboardNavBtn");
  if (!button) return;
  if (mobileLogout) mobileLogout.hidden = !state.auth;
  if (!state.auth) {
    button.textContent = "Masuk";
    button.dataset.page = "login-customer";
    delete button.dataset.logout;
    if (dashboardButton) {
      dashboardButton.textContent = "Dashboard";
      dashboardButton.dataset.page = "profile";
    }
    return;
  }
  const roleNames = { customer: "Pembeli", b2b: "Agen", seller: "Seller", admin: "Admin" };
  const dashboardPages = { customer: "profile", b2b: "b2b", seller: "seller", admin: "admin" };
  button.textContent = `Keluar · ${roleNames[state.auth.role]}`;
  button.title = `Keluar dari akun ${state.auth.email}`;
  button.removeAttribute("data-page");
  button.dataset.logout = "true";
  if (dashboardButton) {
    dashboardButton.textContent = "Dashboard";
    dashboardButton.dataset.page = dashboardPages[state.auth.role];
  }
}

async function logout() {
  state.auth = null;
  saveState();
  renderAll();
  navigate("home");
  showToast("Anda telah keluar dari akun.");
}

function renderAll() {
  expireOverdueOrders();
  renderProducts();
  renderWholesale();
  renderAuctions();
  renderCartCount();
  renderCart();
  renderProfile();
  renderSellerDashboard();
  renderAdminDashboard();
  renderAuthUI();
  renderDailyRecipes();
  renderVideosDiscovery();
  renderVideoCatalog();
  if ($("#page-payment")?.classList.contains("active")) renderPayment();
}

function renderWholesale() {
  const container = $("#wholesaleProducts");
  if (!container) return;
  const baseProducts = allProducts()
    .filter((product) => ["Hasil Laut", "Sayuran", "Bahan Pokok", "Rempah"].includes(product.category))
    .slice(0, 8);
  const gradeConfig = {
    A: { discount: 10, factor: 0.90, label: "Pilihan terbaik" },
    B: { discount: 18, factor: 0.82, label: "Mutu standar" },
    C: { discount: 24, factor: 0.76, label: "Harga ekonomis" }
  };
  const grades = activeWholesaleGrade === "Semua" ? ["A", "B", "C"] : [activeWholesaleGrade];
  const wholesaleProducts = baseProducts.flatMap((product) => grades.map((grade) => ({ product, grade })));
  container.innerHTML = wholesaleProducts.map(({ product, grade }) => {
    const bulkPrice = Math.round(product.price * gradeConfig[grade].factor);
    return `<article class="wholesale-card grade-card-${grade}">
      <div class="wholesale-card-image">
        <img src="${escapeHtml(productImageUrl(product))}" alt="${escapeHtml(product.name)}" loading="lazy">
        <span class="wholesale-discount">Hemat ${gradeConfig[grade].discount}%</span>
        <span class="wholesale-grade-badge grade-${grade}">Grade ${grade}</span>
      </div>
      <div class="wholesale-card-info">
        <span class="product-category">${escapeHtml(product.category)}</span>
        <h3>${escapeHtml(product.name)}</h3>
        <p class="wholesale-grade-desc">${gradeConfig[grade].label}</p>
        <div class="wholesale-pricing"><strong>${money(bulkPrice)}</strong><del>${money(product.price)}</del></div>
        <p class="wholesale-minimum">Mulai dari 10 ${escapeHtml(product.unit)} · stok ${escapeHtml(String(product.stock))}</p>
        <button class="btn" data-wholesale-add="${escapeHtml(product.id)}">Tambah 10 ${escapeHtml(product.unit)}</button>
      </div>
    </article>`;
  }).join("");
}

function getAuctionCurrentBid(lot) {
  const lotBids = state.auctionBids.filter((bid) => bid.lotId === lot.id);
  return lotBids.reduce((highest, bid) => Math.max(highest, Number(bid.amount)), lot.startingBid);
}

function renderAuctions() {
  const container = $("#auctionLots");
  if (!container) return;
  const search = ($("#auctionSearch")?.value || "").trim().toLocaleLowerCase("id-ID");
  const sort = $("#auctionSort")?.value || "ending";
  const availableLots = auctionLots
    .map((lot) => ({ lot, product: findProduct(lot.productId), currentBid: getAuctionCurrentBid(lot) }))
    .filter(({ product }) => product);
  $$("#auctionFilters [data-auction-filter]").forEach((button) => {
    const category = button.dataset.auctionFilter;
    button.hidden = category !== "Semua" && !availableLots.some(({ lot }) => lot.category === category);
    button.classList.toggle("active", category === activeAuctionFilter);
  });
  const lots = availableLots
    .filter(({ lot, product }) =>
      (activeAuctionFilter === "Semua" || lot.category === activeAuctionFilter) &&
      (!search || `${product.name} ${product.location} ${product.seller}`.toLocaleLowerCase("id-ID").includes(search)))
    .sort((a, b) => sort === "price-low"
      ? a.currentBid - b.currentBid
      : sort === "price-high"
        ? b.currentBid - a.currentBid
        : auctionLots.indexOf(a.lot) - auctionLots.indexOf(b.lot));
  const lotCount = $("#auctionLotCount");
  const resultCount = $("#auctionResultCount");
  if (lotCount) lotCount.textContent = String(availableLots.length);
  if (resultCount) resultCount.textContent = `${lots.length} lot`;
  if (!lots.length) {
    container.innerHTML = `<div class="empty-state"><div class="empty-emoji">🐟</div><h3>Lot tidak ditemukan</h3><p>Coba kata kunci atau kategori lain.</p></div>`;
    return;
  }
  container.innerHTML = lots.map(({ lot, product, currentBid }) => {
    const minimumBid = currentBid + lot.increment;
    const bids = lot.initialBids + state.auctionBids.filter((bid) => bid.lotId === lot.id).length;
    return `<article class="auction-card">
      <div class="auction-card-image">
        <img src="${escapeHtml(productImageUrl(product))}" alt="${escapeHtml(product.name)}" loading="lazy">
        <span class="auction-live-badge"><i></i> Lelang aktif</span>
        <span class="auction-quantity">${lot.quantity} kg</span>
      </div>
      <div class="auction-card-content">
        <div class="auction-card-meta"><span>${escapeHtml(lot.category)}</span><small>${escapeHtml(product.location)}</small></div>
        <h3>${escapeHtml(product.name)}</h3>
        <p class="auction-seller">Oleh ${escapeHtml(product.seller)}</p>
        <div class="auction-price-row"><div><small>Penawaran tertinggi</small><strong>${money(currentBid)}<em>/kg</em></strong></div><span>${bids} penawaran</span></div>
        <div class="auction-ending">◷ ${escapeHtml(lot.endingLabel)}</div>
        <form class="auction-bid-form" data-auction-bid-form="${escapeHtml(lot.id)}">
          <label for="${escapeHtml(lot.id)}-bid">Penawaranmu <small>Min. ${money(minimumBid)}/kg</small></label>
          <div class="auction-bid-entry"><input id="${escapeHtml(lot.id)}-bid" name="bid" type="number" min="${minimumBid}" step="${lot.increment}" required placeholder="${minimumBid}"><button class="btn btn-green" type="submit">Tawar</button></div>
        </form>
      </div>
    </article>`;
  }).join("");
}

function navigate(page) {
  const showVideoCatalog = page === "feed";
  if (showVideoCatalog) page = "home";
  if (page === "payment" && !["customer","b2b"].includes(state.auth?.role)) {
    page = "login-customer";
    showToast("Silakan login untuk melihat pembayaran.");
  }
  if (page !== "payment") window.clearInterval(paymentTimer);
  const requiredRole = { profile: "customer", b2b: "b2b", seller: "seller", admin: "admin" }[page];
  if (requiredRole && state.auth?.role !== requiredRole) {
    page = `login-${requiredRole}`;
    showToast(state.auth ? "Dashboard ini khusus untuk peran tersebut." : "Silakan login untuk membuka dashboard.");
  }
  const target = $(`#page-${page}`);
  if (!target) return;
  if (page === "payment") renderPayment();
  document.body.classList.toggle("admin-mode", page === "admin");
  const topbar = $(".topbar");
  const footer = $(".site-footer");
  if (topbar) topbar.hidden = page === "admin";
  if (footer) footer.hidden = page === "admin";
  if (page !== "home") $("#feedVideo").pause();
  $$(".page").forEach((section) => section.classList.toggle("active", section === target));
  $$(".desktop-nav [data-page]").forEach((button) => {
    const active = button.dataset.page === (showVideoCatalog ? "feed" : page);
    button.classList.toggle("active", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  $("#mobileMenu").classList.remove("open");
  $("#mobileMenuBtn").setAttribute("aria-expanded", "false");
  if (showVideoCatalog) {
    window.requestAnimationFrame(() => $("#homeVideoFeed").scrollIntoView({ behavior: "smooth", block: "start" }));
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function renderVideosDiscovery() {
  const container = $("#exploreVideos");
  if (!container) return;
  container.innerHTML = rankedVideos().map(({ video }, index) => `<article class="discovery-card" tabindex="0" role="button" aria-label="Tonton video kategori ${escapeHtml(video.category)}" data-video-index="${index}">
    <video src="${escapeHtml(video.videoUrl)}" muted playsinline preload="metadata" tabindex="-1" aria-hidden="true"></video>
    <div><span class="video-catalog-category-label">${escapeHtml(video.category)}</span><p>${escapeHtml(video.caption)}</p></div>
  </article>`).join("");
}

function renderVideoCatalog() {
  const filters = $("#videoCategoryFilters");
  const catalog = $("#videoCatalog");
  if (!filters || !catalog) return;
  const categories = ["Semua", ...new Set(videos.map((video) => video.category))];
  filters.innerHTML = categories.map((category) => `<button class="video-category-filter${activeVideoCategory === category ? " active" : ""}" data-video-filter="${escapeHtml(category)}" aria-pressed="${activeVideoCategory === category}">${escapeHtml(category)}</button>`).join("");
  const visibleVideos = rankedVideos()
    .map((entry, rankedIndex) => ({ ...entry, rankedIndex }))
    .filter(({ video }) => activeVideoCategory === "Semua" || video.category === activeVideoCategory);
  catalog.innerHTML = visibleVideos.length
    ? visibleVideos.map(({ video, rankedIndex }) => {
      const liked = state.likedVideos.includes(video.id);
      return `<article class="video-catalog-card">
        <button class="video-catalog-cover" data-video-index="${rankedIndex}" aria-label="Putar video kategori ${escapeHtml(video.category)}">
          <video src="${escapeHtml(video.videoUrl)}" muted playsinline preload="metadata" tabindex="-1" aria-hidden="true"></video>
        </button>
        <div class="video-catalog-info">
          <span class="video-catalog-category-label">${escapeHtml(video.category)}</span>
          <p>${escapeHtml(video.caption)}</p>
          <div class="video-catalog-actions">
            <button class="video-like-button${liked ? " liked" : ""}" data-video-like="${escapeHtml(video.id)}" aria-pressed="${liked}">${liked ? "♥" : "♡"} ${shortCount(video.likes + (liked ? 1 : 0))}</button>
            <button class="video-open-button" data-video-index="${rankedIndex}">Tonton video</button>
          </div>
        </div>
      </article>`;
    }).join("")
    : `<div class="empty-state video-catalog-empty"><h3>Belum ada video</h3><p>Belum ada video pada klasifikasi ini.</p></div>`;
  $$(".video-category-filter", filters).forEach((button) => {
    button.classList.toggle("active", button.dataset.videoFilter === activeVideoCategory);
  });
}

function renderDailyRecipes() {
  const container = $("#dailyRecipes");
  if (!container) return;

  $("#dailyRecipeDate").textContent = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long"
  });

  const availableRecipes = dailyRecipes.map((recipe) => {
    const ingredients = recipe.ingredients.map(({ id, quantity }) => ({
      product: findProduct(id),
      quantity
    }));
    if (ingredients.some(({ product, quantity }) => !product || Number(product.stock) < quantity)) return null;
    return {
      recipe,
      ingredients,
      total: ingredients.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0)
    };
  }).filter(Boolean);

  container.innerHTML = availableRecipes.length
    ? availableRecipes.map(({ recipe, ingredients, total }) => `<article class="recipe-card">
        <h3>${escapeHtml(recipe.name)}</h3>
        <p class="recipe-description">${escapeHtml(recipe.description)}</p>
        <div class="recipe-ingredients">${ingredients.map(({ product, quantity }) => `<div class="recipe-ingredient">
          <img src="${escapeHtml(productImageUrl(product))}" alt="" loading="lazy">
          <span class="recipe-ingredient-name">${escapeHtml(product.name)}<small>${quantity} ${escapeHtml(product.unit)}</small></span>
          <strong>${money(product.price * quantity)}</strong>
        </div>`).join("")}</div>
        <div class="recipe-card-footer">
          <div class="recipe-total"><span>Total bahan</span><strong>${money(total)}</strong></div>
          <button class="btn btn-green" data-recipe-checkout="${escapeHtml(recipe.id)}">Beli menu &amp; checkout</button>
        </div>
      </article>`).join("")
    : `<div class="empty-state recipe-empty"><div class="empty-emoji">🍲</div><h3>Belum ada menu yang tersedia</h3><p>Semua bahan untuk rekomendasi hari ini sedang habis.</p></div>`;
}

function rankedVideos() {
  const catalogVideos = videos.concat((state.extraVideos || []).map((video) => ({
    ...video,
    videoUrl: video.videoMediaId ? uploadedMediaUrls.get(video.videoMediaId) || "" : video.videoUrl
  })));
  return catalogVideos.map((video, index) => ({ video, index })).sort((a, b) => {
    const scoreA = (Number(state.scores[a.video.category]) || 0) * 100 + a.video.views / 1000;
    const scoreB = (Number(state.scores[b.video.category]) || 0) * 100 + b.video.views / 1000;
    return scoreB - scoreA;
  });
}

function shortCount(value) {
  return value >= 1000 ? `${(value / 1000).toFixed(value >= 10000 ? 0 : 1).replace(/\.0$/, "")}k` : String(value);
}

function playFeedVideo() {
  const videoElement = $("#feedVideo");
  if (!videoElement || !videoElement.getAttribute("src")) return;
  const playRequest = videoElement.play();
  if (playRequest && typeof playRequest.catch === "function") {
    playRequest.catch((error) => {
      console.error("Video tidak dapat diputar.", error);
      showToast("Video belum dapat diputar. Periksa file atau koneksi.");
    });
  }
}

function renderCurrentVideo(autoplay = true) {
  const videoData = rankedVideos()[currentVideoIndex]?.video;
  const videoElement = $("#feedVideo");
  if (!videoData || !videoElement) return;
  videoElement.pause();
  if (videoData.videoUrl) {
    videoElement.src = videoData.videoUrl;
  } else {
    videoElement.removeAttribute("src");
    showToast("File video untuk konten ini belum tersedia.");
  }
  videoElement.removeAttribute("poster");
  videoElement.muted = $("#soundBtn").dataset.muted !== "false";
  videoElement.load();
  $("#videoModalTitle").textContent = "Video produk";
  $("#videoModalCategory").textContent = videoData.category;
  $("#videoCaption").textContent = videoData.caption;
  $("#likeCount").textContent = shortCount(videoData.likes + (state.likedVideos.includes(videoData.id) ? 1 : 0));
  $("#likeBtn").classList.toggle("liked", state.likedVideos.includes(videoData.id));
  $("#taggedProduct").innerHTML = videoData.productIds.map((id) => {
    const product = findProduct(id);
    return product ? `<img src="${escapeHtml(productImageUrl(product))}" alt=""><div><strong>${escapeHtml(product.name)}</strong><small>${money(product.price)}</small></div><button data-video-product="${escapeHtml(product.id)}">Lihat</button>` : "";
  }).join("");
  if (autoplay) playFeedVideo();
}

function openVideo(index) {
  const videoData = rankedVideos()[index]?.video;
  if (!videoData) {
    showToast("Video tidak ditemukan.");
    return;
  }
  currentVideoIndex = index;
  renderCurrentVideo();
  openModal($("#videoPlayerModal"));
}

function renderAdminDetail(type, id) {
  const content = $("#adminDetailContent");
  if (!content) return;
  if (type === "partner") {
    const partner = state.adminPartners.find((item) => item.id === id);
    if (!partner) return;
    content.innerHTML = `<p class="eyebrow">DETAIL MITRA</p><h2>${escapeHtml(partner.name)}</h2><div class="admin-detail-grid"><div><span>ID Mitra</span><strong>${partner.id}</strong></div><div><span>Jenis</span><strong>${partner.type}</strong></div><div><span>Lokasi</span><strong>${escapeHtml(partner.location)}</strong></div><div><span>Status</span><strong>${partner.status}</strong></div></div><h3>Informasi usaha</h3><p class="muted">Produk dijual: ${escapeHtml(partner.products)}</p><p class="muted">Pendaftaran: ${partner.registered}</p><h3>Riwayat penjualan</h3><div class="admin-detail-total">${money(partner.sales)} <small>total penjualan tercatat</small></div>`;
  } else if (type === "product") {
    const product = findProduct(id);
    if (!product) return;
    content.innerHTML = `<img class="admin-detail-image" src="${escapeHtml(productImageUrl(product))}" alt=""><p class="eyebrow">${escapeHtml(product.category)} · Grade ${escapeHtml(product.grade || "A")}</p><h2>${escapeHtml(product.name)}</h2><div class="admin-detail-grid"><div><span>Supplier</span><strong>${escapeHtml(product.seller)}</strong></div><div><span>Lokasi</span><strong>${escapeHtml(product.location)}</strong></div><div><span>Harga eceran</span><strong>${money(product.price)}</strong></div><div><span>Harga grosir</span><strong>${money(Math.round(product.price * 0.82))}</strong></div></div><p class="muted">${escapeHtml(product.description || "")}</p>`;
  } else if (type === "b2b") {
    const item = state.adminB2B.find((entry) => entry.id === id);
    if (!item) return;
    content.innerHTML = `<p class="eyebrow">VERIFIKASI AGEN</p><h2>${escapeHtml(item.business)}</h2><div class="admin-detail-grid"><div><span>Pemilik</span><strong>${escapeHtml(item.owner)}</strong></div><div><span>Jenis usaha</span><strong>${escapeHtml(item.type)}</strong></div><div><span>Alamat</span><strong>${escapeHtml(item.address)}</strong></div><div><span>Telepon</span><strong>${escapeHtml(item.phone)}</strong></div></div><h3>Dokumen pendukung</h3><div class="admin-document-preview">▧<strong>${escapeHtml(item.document)}</strong><small>Dokumen belum tersedia</small></div>`;
  } else if (type === "qc") {
    const item = state.adminQC.find((entry) => entry.id === id);
    if (!item) return;
    content.innerHTML = `<p class="eyebrow">CATATAN QUALITY CONTROL</p><h2>${escapeHtml(item.product)}</h2><p class="muted">${escapeHtml(item.condition)}</p><label class="admin-note-field">Catatan kualitas<textarea id="qcNoteInput" rows="4">${escapeHtml(item.note)}</textarea></label><button class="admin-primary-btn" data-admin-save-qc="${item.id}">Simpan Catatan</button>`;
  } else if (type === "order") {
    content.innerHTML = `<p class="eyebrow">DETAIL PESANAN</p><h2>${escapeHtml(id)}</h2><div class="admin-detail-grid"><div><span>Status</span><strong>Dalam pengiriman</strong></div><div><span>Pembayaran</span><strong>Berhasil</strong></div><div><span>Pengiriman</span><strong>Kurir AgriSea</strong></div><div><span>Estimasi</span><strong>1–2 hari</strong></div></div><h3>Ringkasan transaksi</h3><p class="muted">Produk dan jumlah pembelian dapat ditinjau pada tabel Manajemen Pesanan.</p>`;
  }
}

function switchAdminView(view) {
  $$(".admin-view").forEach((section) => section.classList.toggle("active", section.id === `admin-view-${view}`));
  $$(".admin-nav [data-admin-view]").forEach((button) => button.classList.toggle("active", button.dataset.adminView === view));
  const titles = {
    dashboard:"Dashboard Admin", partners:"Manajemen Mitra", products:"Manajemen Produk", categories:"Manajemen Kategori",
    orders:"Manajemen Pesanan", transactions:"Transaksi & Pembayaran", b2b:"Verifikasi Agen",
    qc:"Quality Control", reports:"Laporan Penjualan", settings:"Pengaturan"
  };
  if ($("#adminHeaderTitle")) $("#adminHeaderTitle").textContent = titles[view] || "Dashboard Admin";
  $("#adminSidebar")?.classList.remove("mobile-open");
  if (view === "dashboard") renderAdminDashboard();
  if (view === "partners") renderPartners();
  if (view === "products") renderAdminProducts();
  if (view === "categories") renderCategories();
  if (view === "orders") renderAdminOrders();
  if (view === "transactions") renderTransactions();
  if (view === "b2b") renderB2B();
  if (view === "qc") renderQC();
  if (view === "reports") renderReports();
}

function updateCartQuantity(productId, delta) {
  const product = findProduct(productId);
  const next = (Number(state.cart[productId]) || 0) + delta;
  if (next <= 0) delete state.cart[productId];
  else if (product && next <= product.stock) state.cart[productId] = next;
  else {
    showToast("Stok produk tidak mencukupi.");
    return;
  }
  saveState();
  renderCart();
  renderCartCount();
  renderProfile();
}

document.addEventListener("click", (event) => {
  const target = event.target.closest("button, a[data-page], [data-video-index]");
  if (!target) return;
  if (target.dataset.ratingScore) {
    const control = target.closest("[data-rating-control]");
    if (!control) return;
    control.dataset.selected = target.dataset.ratingScore;
    control.querySelectorAll("[data-rating-score]").forEach((button) => {
      const selected = Number(button.dataset.ratingScore) <= Number(control.dataset.selected);
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(button === target));
    });
    control.querySelector("[data-submit-rating]").disabled = false;
    return;
  }
  if (target.dataset.confirmReceipt) {
    const order = state.orders.find((item) =>
      item.id === target.dataset.confirmReceipt && item.customerEmail === state.auth?.email
    );
    if (!["customer", "b2b"].includes(state.auth?.role) || !order || order.status !== "Dalam Pengiriman") {
      showToast("Pesanan ini tidak dapat dikonfirmasi.");
      return;
    }
    order.status = "Pesanan Diterima";
    order.receivedAt = Date.now();
    order.completedAt = order.receivedAt;
    if (orderPaymentKey(order) === "cod") {
      order.paymentStatus = "Lunas";
      order.paidAt = order.receivedAt;
    }
    saveState();
    renderAll();
    showToast("Pesanan dikonfirmasi telah sampai. Silakan beri rating produk.");
    return;
  }
  if (target.hasAttribute("data-submit-rating")) {
    const control = target.closest("[data-rating-control]");
    const order = state.orders.find((item) =>
      item.id === control?.dataset.orderId && item.customerEmail === state.auth?.email
    );
    const rating = Number(control?.dataset.selected);
    const productId = control?.dataset.productId;
    const deliveredStatuses = ["Pesanan Diterima", "Transaksi Selesai", "Selesai"];
    if (!["customer", "b2b"].includes(state.auth?.role) || !order ||
      !deliveredStatuses.includes(order.status) ||
      !(order.items || []).some((item) => item.productId === productId) ||
      !Number.isInteger(rating) || rating < 1 || rating > 5) {
      showToast("Rating tidak dapat dikirim. Pastikan pesanan sudah diterima dan bintang sudah dipilih.");
      return;
    }
    if (state.productRatings.some((item) =>
      item.orderId === order.id && item.productId === productId && item.customerEmail === state.auth.email
    )) {
      showToast("Produk ini sudah diberi rating untuk pesanan tersebut.");
      return;
    }
    state.productRatings.push({
      orderId: order.id,
      productId,
      customerEmail: state.auth.email,
      rating,
      createdAt: Date.now()
    });
    saveState();
    renderProducts();
    renderProfile();
    renderB2BDashboard();
    showToast("Terima kasih, rating produk berhasil dikirim.");
    return;
  }
  if (target.dataset.adminView) {
    switchAdminView(target.dataset.adminView);
    return;
  }
  if (target.dataset.adminViewTrigger) {
    switchAdminView(target.dataset.adminViewTrigger);
    return;
  }
  if (target.dataset.salesPeriod) {
    $$(".admin-period-tabs button").forEach((button) => button.classList.toggle("active", button === target));
    renderSalesChart(target.dataset.salesPeriod);
    return;
  }
  if (target.id === "adminCollapseBtn") {
    $("#adminSidebar").classList.toggle("collapsed");
    target.textContent = $("#adminSidebar").classList.contains("collapsed") ? "›" : "‹";
    return;
  }
  if (target.id === "adminMobileMenu") {
    $("#adminSidebar").classList.toggle("mobile-open");
    return;
  }
  if (target.id === "adminNotificationBtn") {
    const pending = state.adminQC.filter((item) => item.status === "Menunggu Pemeriksaan").length;
    showToast(pending ? `Ada ${pending} produk menunggu validasi QC.` : "Tidak ada produk yang menunggu validasi QC.");
    return;
  }
  if (target.id === "adminAddPartnerBtn") {
    $("#adminPartnerForm").reset();
    $("#adminPartnerModalTitle").textContent = "Tambah Mitra";
    openModal($("#adminPartnerModal"));
    return;
  }
  if (target.id === "adminAddProductBtn") {
    $("#adminProductForm").reset();
    $("#adminProductModalTitle").textContent = "Tambah Produk";
    openModal($("#adminProductModal"));
    return;
  }
  if (target.id === "adminAddCategoryBtn") {
    const name = window.prompt("Nama kategori baru:");
    if (name && name.trim() && !state.adminCategories.includes(name.trim())) {
      state.adminCategories.push(name.trim());
      saveState();
      renderCategories();
      showToast("Kategori berhasil ditambahkan.");
    }
    return;
  }
  if (target.dataset.adminCategoryDelete) {
    pendingAdminConfirm = () => {
      state.adminCategories = state.adminCategories.filter((category) => category !== target.dataset.adminCategoryDelete);
      saveState();
      renderCategories();
      showToast("Kategori berhasil dihapus.");
    };
    $("#adminConfirmText").textContent = `Hapus kategori ${target.dataset.adminCategoryDelete}?`;
    openModal($("#adminConfirmModal"));
    return;
  }
  if (target.dataset.adminPartnerStatus) {
    const partner = state.adminPartners.find((item) => item.id === target.dataset.adminPartnerStatus);
    if (partner) {
      partner.status = target.dataset.status;
      saveState();
      renderPartners();
      renderAdminPendingB2B();
      showToast(`Status mitra diubah menjadi ${partner.status}.`);
    }
    return;
  }
  if (target.dataset.adminB2bAction) {
    const item = state.adminB2B.find((entry) => entry.id === target.dataset.adminB2bAction);
    if (item) {
      item.status = target.dataset.status;
      saveState();
      renderB2B();
      renderAdminPendingB2B();
      showToast(`Permohonan Agen ${item.status.toLowerCase()}.`);
    }
    return;
  }
  if (target.dataset.adminQc) {
    const item = state.adminQC.find((entry) => entry.id === target.dataset.adminQc);
    if (item) {
      item.status = target.dataset.status;
      const product = item.productId && findProductRecord(item.productId);
      if (product) {
        product.qcStatus = item.status;
        product.active = item.status === "Lolos QC";
      }
      saveState();
      renderAll();
      showToast(`Status QC diperbarui: ${item.status}.`);
    }
    return;
  }
  if (target.dataset.adminProductActive) {
    const override = state.adminProductOverrides[target.dataset.adminProductActive] || {};
    override.active = override.active === false;
    state.adminProductOverrides[target.dataset.adminProductActive] = override;
    saveState();
    renderAdminProducts();
    showToast(override.active ? "Produk diaktifkan." : "Produk dinonaktifkan.");
    return;
  }
  if (target.dataset.adminProductEdit) {
    const product = findProductRecord(target.dataset.adminProductEdit);
    if (!product) return;
    const form = $("#adminProductForm");
    form.elements.id.value = product.id;
    form.elements.name.value = product.name;
    form.elements.category.value = product.category;
    form.elements.supplier.value = product.seller;
    form.elements.retailPrice.value = product.price;
    form.elements.wholesalePrice.value = Math.round(product.price * 0.82);
    form.elements.stock.value = product.stock;
    form.elements.unit.value = product.unit;
    $("#adminProductModalTitle").textContent = "Edit Produk";
    openModal($("#adminProductModal"));
    return;
  }
  if (target.dataset.adminProductDelete) {
    pendingAdminConfirm = () => {
      if (target.dataset.adminProductDelete.startsWith("custom-")) {
        state.extraProducts = state.extraProducts.filter((product) => product.id !== target.dataset.adminProductDelete);
      } else {
        state.adminDeletedProducts.push(target.dataset.adminProductDelete);
      }
      saveState();
      renderAdminProducts();
      renderAdminDashboard();
      showToast("Produk berhasil dihapus dari katalog.");
    };
    $("#adminConfirmText").textContent = "Hapus produk ini dari katalog? Tindakan dapat mempengaruhi stok dan marketplace.";
    openModal($("#adminConfirmModal"));
    return;
  }
  if (target.dataset.adminDetail) {
    renderAdminDetail(target.dataset.adminDetail, target.dataset.id);
    openModal($("#adminDetailModal"));
    return;
  }
  if (target.dataset.openPayment) {
    openPayment(target.dataset.openPayment);
    return;
  }
  if (target.dataset.copyText) {
    copyText(target.dataset.copyText);
    return;
  }
  if (target.dataset.paymentConfirm) {
    const order = state.orders.find((item) => item.id === target.dataset.paymentConfirm);
    if (!order || order.status !== "Menunggu Pembayaran") return;
    target.disabled = true;
    target.textContent = "Memverifikasi pembayaran...";
    window.setTimeout(() => {
      order.status = "Pembayaran Berhasil";
      order.paymentStatus = "Lunas";
      order.paidAt = Date.now();
      saveState();
      renderAll();
      recordActivity(`Membayar pesanan ${order.id}`, null);
      showToast("Status pembayaran dicatat pada browser ini.");
    }, 1200);
    return;
  }
  if (target.dataset.paymentCancel) {
    const order = state.orders.find((item) => item.id === target.dataset.paymentCancel);
    if (!order) return;
    pendingAdminConfirm = () => {
      cancelOrder(order, "Dibatalkan oleh pembeli");
      saveState();
      closeModals();
      renderAll();
      showToast(`Pesanan ${order.id} dibatalkan.`);
    };
    $("#adminConfirmText").textContent = `Batalkan pesanan ${order.id}? Stok produk akan dikembalikan.`;
    openModal($("#adminConfirmModal"));
    return;
  }
  if (target.dataset.repeatOrder) {
    const order = state.orders.find((item) => item.id === target.dataset.repeatOrder);
    if (!order) return;
    let added = 0;
    (order.items || []).forEach((item) => {
      const product = findProduct(item.productId);
      if (product && product.stock >= Number(item.quantity)) {
        state.cart[product.id] = Number(item.quantity);
        added += 1;
      }
    });
    if (added) state.repeatOrders.unshift(state.auth?.email || "Pengunjung");
    saveState();
    renderAll();
    if (added) navigate("cart");
    showToast(added ? "Pesanan berulang dimuat ke keranjang." : "Produk pesanan lama tidak tersedia.");
    return;
  }
  if (target.dataset.sellerEdit) {
    const product = findProductRecord(target.dataset.sellerEdit);
    if (!product || product.sellerEmail !== state.auth?.email) {
      showToast("Produk ini bukan milik toko yang sedang aktif.");
      return;
    }
    $("#sellerProductId").value = product.id;
    $("#sellerProductName").value = product.name;
    $("#sellerProductCategory").value = product.category;
    $("#sellerProductGrade").value = product.grade || "A";
    $("#sellerProductPrice").value = product.price;
    $("#sellerWholesaleTier2").value = product.wholesaleTiers?.[1]?.price || Math.round(product.price * 0.92);
    $("#sellerWholesaleTier3").value = product.wholesaleTiers?.[2]?.price || Math.round(product.price * 0.86);
    $("#sellerProductMoq").value = product.moq || 5;
    $("#sellerProductStock").value = product.stock;
    $("#sellerProductUnit").value = product.unit;
    $("#sellerProductLocation").value = product.location || "";
    $("#sellerProductHarvestDate").value = product.harvestDate || "";
    $("#sellerProductFreshness").value = product.freshness || "";
    $("#sellerFormNotice").textContent = "Mode edit: foto atau video lama dipertahankan jika tidak dipilih ulang.";
    document.querySelector("#sellerProductForm")?.scrollIntoView({ behavior:"smooth", block:"start" });
    return;
  }
  if (target.dataset.sellerDelete) {
    const product = findProductRecord(target.dataset.sellerDelete);
    if (!product || product.sellerEmail !== state.auth?.email) {
      showToast("Produk ini bukan milik toko yang sedang aktif.");
      return;
    }
    pendingAdminConfirm = () => {
      state.extraProducts = state.extraProducts.filter((product) => product.id !== target.dataset.sellerDelete);
      state.adminQC = state.adminQC.filter((item) => item.productId !== target.dataset.sellerDelete);
      saveState();
      renderAll();
      showToast("Produk berhasil dihapus.");
    };
    $("#adminConfirmText").textContent = "Hapus produk toko ini?";
    openModal($("#adminConfirmModal"));
    return;
  }
  if (target.dataset.adminSaveQc) {
    const item = state.adminQC.find((entry) => entry.id === target.dataset.adminSaveQc);
    if (item) {
      item.note = $("#qcNoteInput")?.value.trim() || "";
      saveState();
      closeModals();
      renderQC();
      showToast("Catatan quality control disimpan.");
    }
    return;
  }
  if (target.id === "openVideoUploadBtn") {
    openModal($("#videoUploadModal"));
    return;
  }
  if (target.dataset.wholesaleGrade) {
    activeWholesaleGrade = target.dataset.wholesaleGrade;
    $$(".wholesale-grade-filter button").forEach((button) => button.classList.toggle("active", button === target));
    renderWholesale();
    return;
  }
  if (target.dataset.wholesaleScroll) {
    const targetSection = document.querySelector(target.dataset.wholesaleScroll);
    targetSection?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (target.dataset.wholesaleAdd) {
    const product = findProduct(target.dataset.wholesaleAdd);
    if (!product) return;
    addToCart(product.id, 10);
    showToast(`10 ${product.unit} ${product.name} ditambahkan ke keranjang.`);
    return;
  }
  if (target.dataset.logout) {
    logout();
    return;
  }
  if (target.dataset.page) {
    event.preventDefault();
    navigate(target.dataset.page);
    return;
  }
  if (target.id === "mobileMenuBtn") {
    const menu = $("#mobileMenu");
    const isOpen = menu.classList.toggle("open");
    target.setAttribute("aria-expanded", String(isOpen));
    return;
  }
  if (target.dataset.category) {
    activeFilter = target.dataset.category;
    navigate("marketplace");
    renderProducts();
    return;
  }
  if (target.dataset.filter) {
    activeFilter = target.dataset.filter;
    renderProducts();
    return;
  }
  if (target.dataset.auctionFilter) {
    activeAuctionFilter = target.dataset.auctionFilter;
    $$("#auctionFilters [data-auction-filter]").forEach((button) => {
      button.classList.toggle("active", button.dataset.auctionFilter === activeAuctionFilter);
    });
    renderAuctions();
    return;
  }
  if (target.dataset.auctionScroll) {
    $(target.dataset.auctionScroll)?.scrollIntoView({ behavior:"smooth", block:"start" });
    return;
  }
  if (target.dataset.videoFilter) {
    activeVideoCategory = target.dataset.videoFilter;
    renderVideoCatalog();
    return;
  }
  if (target.dataset.videoLike) {
    const video = videos.find((item) => item.id === target.dataset.videoLike);
    if (!video) {
      showToast("Video tidak ditemukan.");
      return;
    }
    const liked = state.likedVideos.includes(video.id);
    state.likedVideos = liked
      ? state.likedVideos.filter((id) => id !== video.id)
      : state.likedVideos.concat(video.id);
    if (!liked) {
      const rankedIndex = rankedVideos().findIndex(({ video: item }) => item.id === video.id);
      if (rankedIndex >= 0) currentVideoIndex = rankedIndex;
      recordActivity(`Menyukai video ${video.creator}`, video.category, 4);
    } else {
      saveState();
    }
    renderVideoCatalog();
    renderProfile();
    return;
  }
  if (target.dataset.addProduct) {
    const quantity = $("#modalQuantity")?.value || 1;
    addToCart(target.dataset.addProduct, quantity);
    return;
  }
  if (target.dataset.recipeCheckout) {
    checkoutRecipe(target.dataset.recipeCheckout);
    return;
  }
  if (target.dataset.detailProduct) {
    showProductDetails(target.dataset.detailProduct);
    return;
  }
  if (target.dataset.cartChange) {
    updateCartQuantity(target.dataset.cartChange, Number(target.dataset.delta));
    return;
  }
  if (target.dataset.removeProduct) {
    delete state.cart[target.dataset.removeProduct];
    saveState();
    renderCart();
    renderCartCount();
    renderProfile();
    showToast("Produk dihapus dari keranjang.");
    return;
  }
  if (target.id === "openCheckout") {
    openCheckout();
    return;
  }
  if (target.hasAttribute("data-close-modal")) {
    closeModals();
    return;
  }
  if (target.id === "likeBtn") {
    const video = rankedVideos()[currentVideoIndex].video;
    const liked = state.likedVideos.includes(video.id);
    state.likedVideos = liked ? state.likedVideos.filter((id) => id !== video.id) : state.likedVideos.concat(video.id);
    saveState();
    if (!liked) recordActivity(`Menyukai video ${video.creator}`, video.category, 4);
    $("#likeCount").textContent = shortCount(video.likes + (liked ? 0 : 1));
    target.classList.toggle("liked", !liked);
    renderProfile();
    renderVideoCatalog();
    return;
  }
  if (target.id === "commentBtn") {
    const video = rankedVideos()[currentVideoIndex].video;
    const comment = window.prompt("Tulis komentar untuk video ini:");
    if (comment && comment.trim()) {
      recordActivity("Mengomentari video " + video.creator, video.category, 1);
      showToast("Komentar dicatat pada aktivitas lokal.");
    }
    return;
  }
  if (target.id === "shareBtn") {
    const video = rankedVideos()[currentVideoIndex].video;
    const shareText = `${video.creator} di AgriSea: ${video.caption}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareText).then(
        () => showToast("Teks video disalin untuk dibagikan."),
        (error) => {
          console.error("Teks video tidak dapat disalin.", error);
          showToast("Tidak dapat menyalin teks video.");
        }
      );
    } else {
      window.prompt("Salin teks untuk dibagikan:", shareText);
    }
    return;
  }
  if (target.id === "soundBtn") {
    const videoElement = $("#feedVideo");
    const muted = !videoElement.muted;
    videoElement.muted = muted;
    target.dataset.muted = String(muted);
    target.querySelector("small").textContent = muted ? "Suara" : "Bisukan";
    return;
  }
  if (target.hasAttribute("data-video-index")) {
    openVideo(Number(target.dataset.videoIndex));
    return;
  }
  if (target.dataset.videoProduct) {
    if ($("#videoPlayerModal").classList.contains("open")) closeModals();
    showProductDetails(target.dataset.videoProduct);
    return;
  }
  if (target.id === "editProfileBtn") {
    const name = window.prompt("Masukkan nama tampilan:", state.profileName);
    if (name && name.trim()) {
      state.profileName = name.trim().slice(0, 50);
      saveState();
      renderProfile();
      showToast("Profil diperbarui.");
    }
    return;
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModals();
  const card = event.target instanceof Element
    ? event.target.closest("[data-video-index]")
    : null;
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openVideo(Number(card.dataset.videoIndex));
  }
});

$("#productSearch").addEventListener("input", renderProducts);
$("#sortProducts").addEventListener("change", renderProducts);
$("#auctionSearch").addEventListener("input", renderAuctions);
$("#auctionSort").addEventListener("change", renderAuctions);

document.addEventListener("change", (event) => {
  const paymentSelect = event.target.closest("[data-payment-change]");
  if (!paymentSelect) return;
  const order = state.orders.find((item) => item.id === paymentSelect.dataset.paymentChange);
  if (!order || order.status !== "Menunggu Pembayaran") return;
  applyPaymentMethod(order, paymentSelect.value);
  saveState();
  renderAll();
  showToast(`Metode pembayaran diganti ke ${paymentMethods[paymentSelect.value].label}.`);
});

document.addEventListener("change", (event) => {
  const select = event.target.closest("[data-seller-order-status]");
  if (!select) return;
  const order = state.orders.find((item) => item.id === select.dataset.sellerOrderStatus);
  if (!order) return;
  if (select.value === "Dibatalkan") {
    cancelOrder(order, "Dibatalkan oleh penjual");
  } else {
    order.status = select.value;
  }
  if (select.value === "Pembayaran Berhasil" && orderPaymentKey(order) !== "cod") {
    order.paymentStatus = "Lunas";
    order.paidAt = order.paidAt || Date.now();
  }
  if (["Pesanan Diterima","Transaksi Selesai"].includes(select.value) && orderPaymentKey(order) === "cod") {
    order.paymentStatus = "Lunas";
    order.paidAt = order.paidAt || Date.now();
  }
  if (select.value === "Transaksi Selesai" || select.value === "Pesanan Diterima") {
    order.completedAt = Date.now();
  }
  saveState();
  renderAll();
  showToast(`Status pesanan ${order.id} diperbarui.`);
});

const b2bQuoteForm = $("#b2bQuoteForm");
if (b2bQuoteForm) b2bQuoteForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(b2bQuoteForm);
  state.repeatOrders.unshift(state.auth?.email || "Pengunjung");
  saveState();
  b2bQuoteForm.reset();
  renderB2BDashboard();
  showToast("Permintaan penawaran/negosiasi berhasil dikirim.");
});

const wholesaleQuoteForm = $("#wholesaleQuoteForm");
if (wholesaleQuoteForm) {
  wholesaleQuoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(wholesaleQuoteForm);
    const businessName = String(formData.get("businessName") || "").trim();
    const product = String(formData.get("product") || "").trim();
    wholesaleQuoteForm.reset();
    showToast(`Permintaan untuk ${businessName || "usaha Anda"} terkirim: ${product || "produk grosir"}.`);
  });
}

const adminPartnerForm = $("#adminPartnerForm");
if (adminPartnerForm) adminPartnerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(adminPartnerForm);
  const id = String(form.get("id") || "");
  const partner = {
    id: id || `MTR-${String(state.adminPartners.length + 1).padStart(3,"0")}`,
    name: String(form.get("name")).trim(),
    type: String(form.get("type")),
    location: String(form.get("location")).trim(),
    products: String(form.get("products")).trim(),
    registered: id ? (state.adminPartners.find((item) => item.id === id)?.registered || new Date().toISOString().slice(0,10)) : new Date().toISOString().slice(0,10),
    status: String(form.get("status")),
    sales: id ? (state.adminPartners.find((item) => item.id === id)?.sales || 0) : 0
  };
  if (id) state.adminPartners = state.adminPartners.map((item) => item.id === id ? partner : item);
  else state.adminPartners.push(partner);
  saveState();
  closeModals();
  renderPartners();
  renderAdminDashboard();
  showToast("Data mitra berhasil disimpan.");
});

const adminProductForm = $("#adminProductForm");
if (adminProductForm) adminProductForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(adminProductForm);
  const id = String(form.get("id") || "");
  const values = {
    name: String(form.get("name")).trim(),
    category: String(form.get("category")),
    seller: String(form.get("supplier")).trim(),
    price: Number(form.get("retailPrice")),
    wholesalePrice: Number(form.get("wholesalePrice")),
    stock: Number(form.get("stock")),
    unit: String(form.get("unit")).trim()
  };
  if (id) {
    state.adminProductOverrides[id] = { ...(state.adminProductOverrides[id] || {}), ...values };
    const extra = state.extraProducts.find((product) => product.id === id);
    if (extra) Object.assign(extra, values);
  } else {
    const newId = `custom-${Date.now()}`;
    state.extraProducts.push({ id:newId, ...values, location:"Lokasi belum diisi", sellerEmail:"", rating:0, grade:"A", image:imageAssets.sellerProductPlaceholder, description:"Produk ditambahkan oleh admin." });
  }
  saveState();
  closeModals();
  renderAdminProducts();
  renderAdminDashboard();
  renderAll();
  showToast("Produk berhasil disimpan.");
});

const adminConfirmAction = $("#adminConfirmAction");
if (adminConfirmAction) adminConfirmAction.addEventListener("click", () => {
  if (pendingAdminConfirm) pendingAdminConfirm();
  pendingAdminConfirm = null;
  closeModals();
});

["partnerSearch","partnerTypeFilter","partnerStatusFilter","adminProductSearch","adminProductCategoryFilter","b2bSearch","b2bStatusFilter","qcStatusFilter","adminGlobalSearch"].forEach((id) => {
  const element = $(`#${id}`);
  if (!element) return;
  element.addEventListener(element.tagName === "SELECT" ? "change" : "input", () => {
    if (["partnerSearch","partnerTypeFilter","partnerStatusFilter"].includes(id)) renderPartners();
    if (["adminProductSearch","adminProductCategoryFilter"].includes(id)) renderAdminProducts();
    if (["b2bSearch","b2bStatusFilter"].includes(id)) renderB2B();
    if (id === "qcStatusFilter") renderQC();
    if (id === "adminGlobalSearch") renderAdminOrders();
  });
});

$$("[data-order-status]").forEach((button) => button.addEventListener("click", () => {
  window.activeAdminOrderStatus = button.dataset.orderStatus;
  $$("[data-order-status]").forEach((item) => item.classList.toggle("active", item === button));
  renderAdminOrders();
}));

const exportReportBtn = $("#exportReportBtn");
if (exportReportBtn) exportReportBtn.addEventListener("click", () => {
  const rows = [["ID Pesanan", "Customer", "Jenis", "Total", "Komisi", "Status", "Tanggal"],
    ...normalizedAdminOrders().map((order) => [
      order.id,
      order.customerName,
      order.type,
      order.total || 0,
      order.commission || 0,
      order.status,
      new Date(order.createdAt).toISOString()
    ])];
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g,'""')}"`).join(",")).join("\r\n");
  const blob = new Blob([csv], { type:"text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "agrisea-laporan-bulanan.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("Laporan CSV berhasil diekspor.");
});

const reportPeriod = $("#reportPeriod");
if (reportPeriod) reportPeriod.addEventListener("change", () => {
  renderReports();
  showToast(`Periode laporan diubah menjadi ${reportPeriod.options[reportPeriod.selectedIndex].text}.`);
});

const adminSettingsForm = $("#adminSettingsForm");
if (adminSettingsForm) adminSettingsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(adminSettingsForm);
  state.adminSettings = {
    adminName:String(form.get("adminName")).trim(),
    adminEmail:String(form.get("adminEmail")).trim(),
    commission:Number(form.get("commission")) || 0,
    orderStatus:String(form.get("orderStatus")),
    notifications:adminSettingsForm.elements.notifications.checked,
    b2bOnly:adminSettingsForm.elements.b2bOnly.checked
  };
  saveState();
  renderAdminDashboard();
  showToast("Pengaturan berhasil disimpan.");
});

const videoUploadForm = $("#videoUploadForm");
if (videoUploadForm) {
  videoUploadForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const file = $("#videoUploadFile").files[0];
    if (!file || !["video/mp4", "video/webm"].includes(file.type.toLowerCase())) {
      showToast("Pilih file video MP4 atau WebM.");
      return;
    }
    const caption = $("#videoUploadCaption").value.trim();
    const type = $("#videoUploadType").value;
    if (!caption) {
      showToast("Tambahkan judul atau keterangan konten.");
      return;
    }
    const videoId = `upload-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const mediaId = `${videoId}-video`;
    const submitButton = videoUploadForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    try {
      await saveUploadedMedia([{ id: mediaId, blob: file, fileName: file.name, mimeType: file.type }]);
      const objectUrl = URL.createObjectURL(file);
      uploadedMediaUrls.set(mediaId, objectUrl);
      state.extraVideos.push({
        id: videoId,
        creator: state.profileName || "Pengguna AgriSea",
        handle: "@pengguna_agrisea",
        caption: `${type}: ${caption}`,
        category: $("#videoUploadCategory").value,
        videoMediaId: mediaId,
        videoUrl: "",
        views: 0,
        likes: 0,
        productIds: []
      });
      if (!saveState()) {
        state.extraVideos.pop();
        revokeUploadedMediaUrls([mediaId]);
        await deleteUploadedMedia([mediaId]);
        showToast("Video tidak dapat disimpan.");
        return;
      }
      videoUploadForm.reset();
      closeModals();
      renderAll();
      showToast("Resep atau review berhasil ditambahkan ke katalog.");
    } catch (error) {
      console.error("Video resep/review tidak dapat disimpan.", error);
      showToast("Unggahan video gagal disimpan.");
    } finally {
      submitButton.disabled = false;
    }
  });
}
function startAuthenticatedSession(account) {
  const partner = state.adminPartners.find((item) => item.email === account.email);
  const b2bProfile = state.adminB2B.find((item) => item.email === account.email);
  state.auth = {
    userId: account.id,
    role: account.role,
    email: account.email,
    displayName: account.displayName,
    storeName: account.storeName || account.displayName,
    businessName: account.businessName || account.displayName,
    partnerProfile: partner ? {
      type: partner.type,
      phone: account.phone || "",
      address: partner.location || "",
      products: partner.products || "",
      capacity: account.capacity || "",
      status: partner.status
    } : null,
    b2bProfile: b2bProfile ? {
      owner: account.displayName,
      phone: account.phone || "",
      address: b2bProfile.address || "",
      type: b2bProfile.type,
      status: b2bProfile.status
    } : null
  };
  if (account.role === "customer") state.profileName = account.displayName;
  renderAll();
  const dashboard = { customer: "profile", b2b: "b2b", seller: "seller", admin: "admin" }[account.role];
  if (pendingCheckout && ["customer", "b2b"].includes(account.role)) {
    pendingCheckout = false;
    navigate("cart");
    openCheckout();
    return;
  }
  navigate(dashboard);
}

$$("[data-login-form]").forEach((form) => form.addEventListener("submit", (event) => {
  event.preventDefault();
  const loginForm = event.currentTarget;
  const role = loginForm.dataset.loginForm;
  const emailInput = loginForm.querySelector('[name="email"]')?.value.trim().toLocaleLowerCase("id-ID");
  const passwordInput = loginForm.querySelector('[name="password"]')?.value;
  if (!emailInput || !passwordInput) {
    showToast("Masukkan email dan password untuk melanjutkan.");
    return;
  }
  const account = state.accounts.find((item) =>
    item.email.toLocaleLowerCase("id-ID") === emailInput &&
    item.password === passwordInput &&
    item.role === role
  );
  if (!account) {
    showToast("Akun tidak ditemukan. Periksa email, kata sandi, dan jenis akun.");
    return;
  }
  startAuthenticatedSession(account);
  showToast("Login berhasil.");
}));

document.addEventListener("submit", (event) => {
  const form = event.target.closest("[data-auction-bid-form]");
  if (!form) return;
  event.preventDefault();
  const lot = auctionLots.find((item) => item.id === form.dataset.auctionBidForm);
  const amount = Number(form.querySelector('[name="bid"]')?.value);
  if (!lot || !Number.isFinite(amount)) {
    showToast("Lot atau nominal penawaran tidak valid.");
    return;
  }
  const currentBid = getAuctionCurrentBid(lot);
  const minimumBid = currentBid + lot.increment;
  if (amount < minimumBid || (amount - currentBid) % lot.increment !== 0) {
    showToast(`Penawaran harus minimal ${money(minimumBid)} dan mengikuti kelipatan ${money(lot.increment)}.`);
    return;
  }
  state.auctionBids.push({
    lotId:lot.id,
    amount,
    bidder:state.auth?.email || "Pengunjung",
    createdAt:Date.now()
  });
  if (!saveState()) {
    state.auctionBids.pop();
    renderAuctions();
    return;
  }
  renderAuctions();
  showToast(`Penawaran ${money(amount)} per kg dicatat di browser ini.`);
});

$$("[data-register-form]").forEach((form) => form.addEventListener("submit", (event) => {
  event.preventDefault();
  const registerForm = event.currentTarget;
  const role = registerForm.dataset.registerForm;
  const emailInput = registerForm.querySelector('[name="email"]')?.value.trim().toLocaleLowerCase("id-ID");
  const password = registerForm.querySelector('[name="password"]')?.value || "";
  const confirmPassword = registerForm.querySelector('[name="confirmPassword"]')?.value;
  const businessName = role === "b2b"
    ? registerForm.querySelector('[name="businessName"]')?.value.trim() || ""
    : "";
  const displayName = role === "customer"
    ? registerForm.querySelector('[name="name"]')?.value.trim() || ""
    : role === "b2b"
      ? registerForm.querySelector('[name="ownerName"]')?.value.trim() || ""
      : role === "admin"
        ? registerForm.querySelector('[name="name"]')?.value.trim() || ""
      : registerForm.querySelector('[name="storeName"]')?.value.trim() || "";
  if (!emailInput || password.length < 8 || !displayName || (role === "b2b" && !businessName)) {
    showToast("Lengkapi nama, email, dan password minimal 8 karakter.");
    return;
  }
  if (state.accounts.some((account) => account.email.toLocaleLowerCase("id-ID") === emailInput)) {
    showToast("Email sudah terdaftar pada browser ini.");
    return;
  }
  if (confirmPassword !== undefined && password !== confirmPassword) {
    showToast("Password dan konfirmasi password tidak sama.");
    return;
  }
  const account = {
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    email: emailInput,
    password,
    role,
    displayName,
    storeName: role === "seller" ? displayName : "",
    businessName,
    phone: registerForm.querySelector('[name="phone"]')?.value.trim() || "",
    address: registerForm.querySelector('[name="address"], [name="businessAddress"]')?.value.trim() || "",
    partnerType: registerForm.querySelector('[name="partnerType"]')?.value || registerForm.querySelector('[name="businessType"]')?.value || "",
    partnerProducts: registerForm.querySelector('[name="partnerProducts"]')?.value.trim() || "",
    capacity: registerForm.querySelector('[name="capacity"]')?.value.trim() || ""
  };
  state.accounts.push(account);
  if (role === "seller") {
    state.adminPartners.push({
      id: account.id,
      name: account.storeName,
      type: account.partnerType || "Seller",
      location: account.address,
      products: account.partnerProducts,
      registered: new Date().toISOString().slice(0, 10),
      status: "Menunggu",
      sales: 0,
      email: account.email
    });
  } else if (role === "b2b") {
    state.adminB2B.push({
      id: account.id,
      business: account.businessName,
      owner: account.displayName,
      type: account.partnerType || "Agen",
      address: account.address,
      phone: account.phone,
      status: "Menunggu",
      document: "Belum ada dokumen",
      email: account.email
    });
  }
  if (!saveState()) {
    state.accounts = state.accounts.filter((item) => item.id !== account.id);
    state.adminPartners = state.adminPartners.filter((item) => item.id !== account.id);
    state.adminB2B = state.adminB2B.filter((item) => item.id !== account.id);
    return;
  }
  registerForm.reset();
  const loginPage = role === "admin" ? "login-admin" : `login-${role}`;
  navigate(loginPage);
  showToast("Akun tersimpan di browser ini. Silakan masuk.");
}));
$("#checkoutShipping")?.addEventListener("change", updateCheckoutTotal);

$("#checkoutForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const entries = cartEntries();
  if (!entries.length) {
    closeModals();
    showToast("Keranjang masih kosong.");
    return;
  }
  const overStock = entries.find(({ product, quantity }) => quantity > Number(product.stock));
  if (overStock) {
    showToast(`Stok ${overStock.product.name} tinggal ${overStock.product.stock}. Ubah jumlah di keranjang.`);
    return;
  }
  const phone = $("#checkoutPhone")?.value.trim() || "";
  if (phone.replace(/\D/g, "").length < 10) {
    showToast("Nomor telepon minimal 10 digit.");
    $("#checkoutPhone")?.focus();
    return;
  }
  const shippingSelect = $("#checkoutShipping");
  const shippingMethod = shippingSelect?.value || "Regular";
  const shippingCost = shippingCostFor(shippingMethod);
  const subtotal = cartTotal();
  const commissionRate = Number(state.adminSettings?.commission ?? 5);
  const total = subtotal + shippingCost;
  const createdAt = Date.now();
  const paymentKey = $("#checkoutPayment")?.value || "cod";
  const order = {
    id: `AGR-${String(createdAt).slice(-6)}`,
    total,
    subtotal,
    shippingCost,
    shippingMethod,
    recipientName: $("#checkoutName")?.value.trim() || "",
    customerName: state.auth?.businessName || $("#checkoutName")?.value.trim() || "",
    phone,
    address: $("#checkoutAddress")?.value.trim() || "",
    type: state.auth?.role === "b2b" ? "B2B" : "B2C",
    commissionRate,
    commission: Math.round(subtotal * commissionRate / 100),
    items: entries.map(({ product, quantity }) => ({
      productId: product.id,
      quantity,
      unitPrice: wholesaleUnitPrice(product, quantity),
      sellerEmail: product.sellerEmail || ""
    })),
    customerEmail: state.auth?.email || "",
    createdAt
  };
  while (state.orders.some((item) => item.id === order.id)) order.id += "X";
  applyPaymentMethod(order, paymentKey);
  state.orders.push(order);
  entries.forEach(({ product, quantity }) => {
    state.inventory[product.id] = Math.max(0, Number(product.stock) - quantity);
    state.scores[product.category] = (Number(state.scores[product.category]) || 0) + 10;
  });
  state.cart = {};
  state.activePaymentOrderId = order.id;
  saveState();
  $("#checkoutForm").reset();
  closeModals();
  renderAll();
  recordActivity(`Membuat pesanan ${order.id}`, null);
  showToast(paymentKey === "cod" ? "Pesanan dicatat pada browser ini." : "Status pesanan dicatat pada browser ini.");
  navigate("payment");
});

$("#sellerProductForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const productForm = event.currentTarget;
  if (state.auth?.role !== "seller") {
    showToast("Login sebagai seller untuk mengajukan produk.");
    navigate("login-seller");
    return;
  }
  const productIdInput = $("#sellerProductId").value;
  const name = $("#sellerProductName").value.trim();
  const price = Number($("#sellerProductPrice").value);
  const unit = $("#sellerProductUnit").value.trim();
  const stock = Number($("#sellerProductStock").value);
  const moq = Number($("#sellerProductMoq").value);
  const tier2 = Number($("#sellerWholesaleTier2").value);
  const tier3 = Number($("#sellerWholesaleTier3").value);
  const imageFile = $("#sellerProductImage").files[0];
  const videoFile = $("#sellerProductVideo").files[0] || null;
  if (!name || !Number.isFinite(price) || price <= 0 || !unit || !Number.isFinite(stock) || stock < 0 || moq < 1) {
    showToast("Lengkapi nama, harga, satuan, MOQ, dan stok.");
    return;
  }
  if (!productIdInput && !imageFile) {
    showToast("Foto produk wajib diunggah untuk produk baru.");
    return;
  }
  if (imageFile && !imageFile.type.startsWith("image/")) {
    showToast("File foto produk harus berupa gambar.");
    return;
  }
  if (videoFile && !["video/mp4", "video/webm"].includes(videoFile.type.toLowerCase())) {
    showToast("Video produk harus berformat MP4 atau WebM.");
    return;
  }
  const productId = productIdInput || `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
  const existing = productIdInput
    ? state.extraProducts.find((product) => product.id === productIdInput)
    : null;
  if (productIdInput && (!existing || existing.sellerEmail !== state.auth.email)) {
    showToast("Produk yang dipilih bukan milik toko Anda.");
    return;
  }
  const submitButton = productForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  const mediaTimestamp = Date.now();
  const imageMediaId = imageFile ? `${productId}-image-${mediaTimestamp}` : existing?.imageMediaId || null;
  const videoMediaId = videoFile ? `${productId}-video-${mediaTimestamp}` : existing?.videoMediaId || null;
  const mediaRecords = [
    imageFile && { id: imageMediaId, blob: imageFile, fileName: imageFile.name, mimeType: imageFile.type },
    videoFile && { id: videoMediaId, blob: videoFile, fileName: videoFile.name, mimeType: videoFile.type }
  ].filter(Boolean);
  const newMediaIds = mediaRecords.map((record) => record.id);
  const previousProduct = existing ? { ...existing } : null;
  const qcIndex = state.adminQC.findIndex((item) => item.productId === productId);
  const previousQc = qcIndex >= 0 ? { ...state.adminQC[qcIndex] } : null;
  try {
    if (mediaRecords.length) await saveUploadedMedia(mediaRecords);
    mediaRecords.forEach((record) => uploadedMediaUrls.set(record.id, URL.createObjectURL(record.blob)));
    const product = {
      ...(existing || {}),
      id: productId,
      name,
      category: $("#sellerProductCategory").value,
      grade: $("#sellerProductGrade").value,
      price,
      unit,
      stock,
      moq,
      seller: state.auth.storeName || state.auth.displayName,
      sellerEmail: state.auth.email,
      sellerId: state.auth.userId,
      wholesaleTiers: [
        { min: 1, max: 4, price },
        { min: 5, max: 19, price: tier2 || Math.round(price * 0.92) },
        { min: 20, max: 49, price: tier3 || Math.round(price * 0.86) },
        { min: 50, max: null, price: null }
      ],
      location: $("#sellerProductLocation").value.trim() || "",
      harvestDate: $("#sellerProductHarvestDate").value || "",
      freshness: $("#sellerProductFreshness").value.trim() || "Segar",
      imageMediaId,
      videoMediaId,
      image: existing?.image || "",
      video: existing?.video || "",
      rating: existing?.rating || 0,
      description: existing?.description || "",
      qcStatus: "Menunggu Pemeriksaan",
      qcNote: "",
      active: false
    };
    const oldMediaIds = existing
      ? [imageFile && existing.imageMediaId, videoFile && existing.videoMediaId].filter(Boolean)
      : [];
    if (existing) {
      state.extraProducts = state.extraProducts.map((item) => item.id === productId ? product : item);
    } else {
      state.extraProducts.push(product);
    }
    const qcRecord = {
      ...(previousQc || {}),
      id: productId,
      productId,
      product: name,
      partner: product.seller,
      category: product.category,
      date: product.harvestDate || new Date().toISOString().slice(0, 10),
      condition: product.freshness,
      status: "Menunggu Pemeriksaan",
      note: ""
    };
    if (qcIndex >= 0) state.adminQC[qcIndex] = qcRecord;
    else state.adminQC.push(qcRecord);
    delete state.inventory[productId];
    if (!saveState()) {
      if (previousProduct) state.extraProducts = state.extraProducts.map((item) => item.id === productId ? previousProduct : item);
      else state.extraProducts = state.extraProducts.filter((item) => item.id !== productId);
      if (previousQc) state.adminQC[qcIndex] = previousQc;
      else state.adminQC = state.adminQC.filter((item) => item.productId !== productId);
      revokeUploadedMediaUrls(newMediaIds);
      if (newMediaIds.length) await deleteUploadedMedia(newMediaIds);
      return;
    }
    revokeUploadedMediaUrls(oldMediaIds);
    if (oldMediaIds.length) {
      try {
        await deleteUploadedMedia(oldMediaIds);
      } catch (cleanupError) {
        console.error("Media produk lama tidak dapat dibersihkan.", cleanupError);
        showToast("Produk tersimpan, tetapi media lama belum dapat dibersihkan.");
      }
    }
    productForm.reset();
    $("#sellerFormNotice").textContent = "Pengajuan tersimpan dan menunggu validasi administrator.";
    renderAll();
    showToast("Produk berhasil diajukan untuk validasi admin.");
  } catch (error) {
    console.error("Pengajuan produk lokal gagal disimpan.", error);
    revokeUploadedMediaUrls(newMediaIds);
    if (newMediaIds.length) {
      await deleteUploadedMedia(newMediaIds).catch((cleanupError) => {
        console.error("Media produk sementara tidak dapat dibersihkan.", cleanupError);
      });
    }
    showToast("Produk gagal disimpan. Periksa ruang penyimpanan browser dan coba kembali.");
  } finally {
    submitButton.disabled = false;
  }
});

$("#feedVideo").addEventListener("error", () => {
  showToast("Video tidak dapat dimuat. Periksa koneksi internet.");
});
$("#feedVideo").addEventListener("ended", () => {
  const video = rankedVideos()[currentVideoIndex]?.video;
  if (video) recordActivity(`Menonton video ${video.creator}`, video.category, 3);
});
$$(".modal-backdrop").forEach((modal) => modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModals();
}));

window.addEventListener("storage", (event) => {
  if (event.key !== storageKey || !event.newValue) return;
  const activeSession = state.auth;
  state = loadState();
  state.auth = activeSession;
  restoreUploadedMedia().then(() => {
    renderAll();
    showToast("Data katalog diperbarui dari aktivitas tab lain.");
  }).catch((error) => {
    console.error("Media produk terbaru tidak dapat dimuat.", error);
    renderAll();
    showToast("Data diperbarui, tetapi sebagian media produk gagal dimuat.");
  });
});

async function initializeLocalApplication() {
  renderAll();
  try {
    await restoreUploadedMedia();
    renderAll();
  } catch (error) {
    console.error("Media lokal AgriSea tidak dapat dipulihkan.", error);
    showToast("Sebagian media lokal tidak dapat dimuat.");
  }
}

initializeLocalApplication();
