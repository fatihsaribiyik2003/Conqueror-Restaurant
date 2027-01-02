import type {
  AtmospherePillar,
  ChefProfile,
  ContactRecord,
  DishItem,
  GalleryPhoto,
  KitchenProcessStep,
  MenuCategory,
  OpeningScheduleRow,
  ReservationRecord,
  RestaurantBrand,
  StaffMember,
  Testimonial,
} from "@/types/restaurant";

export const RESTAURANT_BRAND: RestaurantBrand = {
  name: "Conqueror Restaurant",
  shortName: "CONQUEROR",
  slogan: "Adana Ocakbaşı, Akmeşe Ateşi ve Taş Fırın Sofrası",
  heroSubheadline:
    "Conqueror Restaurant'ta; zırhta çekilmiş Adana kebap, terbiyeli kuzu şiş, ciğer şiş ve günlük taze lezzetlerle sıcak bir sofra deneyimi.",
  heroImageUrl:
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1600&q=85",
  introHeadline: "Ateşin Sabrı, Toprağın Mevsimi",
  introParagraphs: [
    "Conqueror Restaurant, Adana yöresinin köklü ocakbaşı ve zırh kebabı geleneğini açık odun ateşi ve taş fırın zanaatıyla buluşturmak için kuruldu.",
    "Her sabah taze hazırlanan zırh kıyması, Trakya ve Toros yaylalarından seçilmiş kuzu etleri ve ev yapımı mezelerimiz gün boyu taze servis edilir.",
  ],
  address: "Merkez Şube — Conqueror Restaurant, İstanbul",
  district: "Conqueror Restaurant · Ocakbaşı & Fırın",
  phone: "+90 (212) 244 14 53",
  email: "sofra@conqueroristanbul.com",
  coordinatesLabel: "41.0256° K, 28.9784° D — Karaköy İskelesi'ne 4 dakika yürüyüş mesafesi",
  googleMapsUrl: "https://maps.google.com/?q=41.0256,28.9784",
  dressCode: "Zarif Günlük (Smart Casual)",
  valetInfo: "Akşam servisi boyunca Boğazkesen girişimizde vale hizmetimiz bulunur.",
};

export const CULINARY_MARQUEE_HIGHLIGHTS: string[] = [
  "Çanakkale Akmeşe Odun Fırını",
  "Günlük Yerel Üretici Tedariki",
  "35 Gün Tuz Odası Kuru Dinlendirme",
  "Şefin Doğal Fermente Sosları",
  "Ayvalık Erken Hasat Soğuk Sıkım",
  "Gaziantep Erken Hasat Boz Fıstık",
  "400°C Geleneksel Taş Tabanlı Fırın",
];

export const KITCHEN_TO_TABLE_PAIR = {
  beforeLabel: "01 / Mutfakta Odun Ateşi & Hazırlık",
  afterLabel: "02 / Sofrada İmza Sunum",
  beforeImageUrl:
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=85",
  afterImageUrl:
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=85",
  caption:
    "Görsel üzerinde gezinerek akmeşe ızgarasındaki hazırlıktan sofradaki bitmiş tabağa geçişi inceleyebilir, tıklayarak dalgayı tüm tuvale yayabilirsiniz.",
};

export const KITCHEN_PROCESS_STEPS: KitchenProcessStep[] = [
  {
    stepNumber: "01",
    title: "Günlük Taze Tedarik",
    subtitle: "06:30 — Üreticiden Mutfağa Kabul",
    durationOrTemp: "42 Yerel Çiftlik & Kıyı Kooperatifi",
    description:
      "Her sabah Karaburun ve Bozcaada teknelerinden taze deniz mahsulleri, Kırklareli mandıralarından günlük manda sütü ürünleri ve yerel bostanlardan mevsim otları mutfağımıza ulaşır.",
    imageUrl:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Taze yerel sebzeler ve günlük mutfak tedariki",
  },
  {
    stepNumber: "02",
    title: "Usta Hazırlık",
    subtitle: "10:00 — Zırh, Hamur & Marinasyon",
    durationOrTemp: "El Açması Hamur & Doğal Dinlendirme",
    description:
      "Etlerimiz sinirlerinden ayrılıp elde zırhlanır, ekşi mayalı taş fırın hamurlarımız 48 saat soğuk fermantasyona bırakılır ve kemik sularımız kısık ocakta ağır ağır çektirilir.",
    imageUrl:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Şefin tezgahta taze malzeme ve hamur hazırlığı",
  },
  {
    stepNumber: "03",
    title: "Taş Fırın & Odun Ateşi",
    subtitle: "18:00 — Akmeşe Koru ve 400°C Taş Taban",
    durationOrTemp: "380°C – 420°C Meşe & Zeytin Odunu",
    description:
      "Çanakkale akmeşesi ve budama zeytin dallarıyla beslenen fırınımızda her malzeme kendi ideal ısısında mühürlenir; duman aroması ürünün doğal özünü örtmeden derinlik katar.",
    imageUrl:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Odun ateşinde yüksek ısıda mühürlenen dinlendirilmiş et",
  },
  {
    stepNumber: "04",
    title: "Sıcak Sunum",
    subtitle: "Servis Anı — El Tornası Seramiklerde Sofra",
    durationOrTemp: "Isıtılmış Tabak & Masada Son Dokunuş",
    description:
      "Fırından ve ızgaradan çıkan tabaklar ısıtılmış el yapımı seramiklerde, erken hasat zeytinyağı ve taze baharat dokunuşlarıyla saniyeler içinde masanıza ulaştırılır.",
    imageUrl:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "Masada sıcak servis edilen imza restoran tabağı",
  },
];

export const OPENING_HOURS: OpeningScheduleRow[] = [
  {
    id: "tue-thu",
    days: "Salı – Perşembe",
    hours: "12:00 – 15:30 / 18:30 – 23:30",
    note: "Öğle à la carte ve akşam odun ateşi servisi",
  },
  {
    id: "fri-sat",
    days: "Cuma – Cumartesi",
    hours: "09:30 – 16:00 / 18:30 – 00:30",
    note: "Hafta sonu taş fırın kahvaltısı ve akşam tadım servisi",
  },
  {
    id: "sun",
    days: "Pazar",
    hours: "09:30 – 22:30",
    note: "Uzun Pazar kahvaltısı ve kesintisiz akşam sofrası",
  },
  {
    id: "mon",
    days: "Pazartesi",
    hours: "Kapalı",
    note: "Yerel üretici tedarik ve mutfak hazırlık günü",
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "kahvaltilar",
    name: "Kahvaltılıklar",
    description: "Sıcak sahanda yumurtalar, menemen, kuymak ve yöresel kahvaltı tabakları",
    imageUrl:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "tost-atistirmalik",
    name: "Tostlar & Atıştırmalıklar",
    description: "Bazlama tostlar, çıtır sepet ve paylaşımlık sıcak atıştırmalıklar",
    imageUrl:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "burgerler",
    name: "Burgerler & Wrapler",
    description: "El yapımı köfte burgerler, özel soslu tavuk burger ve dürüm çeşitleri",
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "baslangiclar",
    name: "Başlangıçlar",
    description: "Soğuk sıkım zeytinyağlılar, mandıra peynirleri ve köz başlangıçlar",
    imageUrl:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "ana-yemekler",
    name: "Ana Yemekler",
    description: "Akmeşe korunda pişen dinlendirilmiş etler, makarnalar ve kıyı balıkları",
    imageUrl:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "tas-firin",
    name: "Taş Fırın",
    description: "48 saat ekşi mayalı hamurla 400°C taş tabanda pişen pideler ve güveçler",
    imageUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "tatlilar",
    name: "Tatlılar",
    description: "Sıcak waffle, tiramisu, tahinli fondan ve günlük taze tatlılar",
    imageUrl:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "icecekler",
    name: "Kahveler & İçecekler",
    description: "Türk kahvesi, nitelikli sıcak-soğuk kahveler, çay ve ev yapımı kokteyller",
    imageUrl:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85",
  },
];

export const MENU_DISHES: DishItem[] = [
  {
    id: "dish-adana-kebap",
    categoryId: "ana-yemekler",
    name: "Zırh Kıyması Adana Kebap",
    shortDescription:
      "Elde zırhla çekilmiş erkek kuzu kıyması, kuyruk yağı, kapya biber ve pul biberle mangal ateşinde; köz domates-biber, sumaklı soğan ve tırnak pide ile.",
    description:
      "Adana yöresinin tescilli usulüyle günlük olarak elde zırhlanan kuzu eti; yalnızca kuyruk yağı, taze kapya biber ve acı pul biberle yoğrulup geniş demir şişlerde meşe korunda pişirilir. Yanında közlenmiş domates-biber, tablacı salatası, ezme ve sıcak tırnak pide ile servis edilir.",
    ingredients: [
      "Zırh Kuzu Kıyması",
      "Kuyruk Yağı",
      "Kapya Biber & Pul Biber",
      "Sumaklı Soğan Piyazı",
      "Köz Domates & Biber",
      "Sıcak Tırnak Pide",
    ],
    allergens: ["Gluten"],
    price: 480,
    currency: "₺",
    prepTimeMinutes: 16,
    calories: 720,
    imageUrl:
      "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=1100&q=85",
    tags: ["popular", "chef", "spicy"],
    inStock: true,
    isChefDailySpecial: true,
    chefRecommendationNote:
      "Makine kullanmadan tamamen elde zırhlanan etimiz meşe korunun sıcaklığıyla lokum kıvamında sulu kalır.",
    portions: [
      {
        id: "single",
        label: "Tek Porsiyon (180g · 1 Şiş)",
        description: "Tablacı salatası, köz sebzeler ve sıcak tırnak pide ile",
        price: 480,
      },
      {
        id: "birbucuk",
        label: "1.5 Porsiyon (270g)",
        description: "Ekstra köz biber, ezme ve sıcak lavaş ilavesiyle",
        price: 690,
      },
      {
        id: "metre",
        label: "Paylaşımlık Metre Adana (4 Kişilik)",
        description: "Masa ortası geniş bakır tepside mezeler eşliğinde",
        price: 1850,
      },
    ],
  },
  {
    id: "dish-kuzu-sis",
    categoryId: "ana-yemekler",
    name: "Adana Usulü Kuzu Şiş Kebap",
    shortDescription:
      "Zeytinyağı ve kekikle 24 saat dinlendirilmiş lokum gibi kuzu şiş; közlenmiş biber, domates, sumaklı soğan ve sıcak lavaş ile.",
    description:
      "Genç erkek kuzu sırtından özenle seçilmiş parçaların soğuk sıkım zeytinyağı, dağ kekiği ve karabiberle dinlendirilip meşe közünde pişirilmesiyle hazırlanır. Yanında ezme, haydari, közlenmiş sebze ve sıcak lavaş sunulur.",
    ingredients: [
      "Marine Kuzu Sırt",
      "Dağ Kekiği",
      "Köz Domates & Yeşil Biber",
      "Sumaklı Soğan",
      "Sıcak Lavaş",
    ],
    allergens: ["Gluten"],
    price: 540,
    currency: "₺",
    prepTimeMinutes: 15,
    calories: 640,
    imageUrl:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1100&q=85",
    tags: ["popular", "chef", "gluten-free"],
    inStock: true,
    isChefDailySpecial: true,
    chefRecommendationNote:
      "Yüksek meşe ateşinde dış yüzeyi mühürlenerek iç suyunu korur; közlenmiş sarımsak ve biberle servis edilir.",
    portions: [
      {
        id: "single",
        label: "Tek Porsiyon (200g)",
        description: "Köz sebzeler, soğan piyazı ve sıcak lavaş ile",
        price: 540,
      },
      {
        id: "birbucuk",
        label: "1.5 Porsiyon (300g)",
        description: "Bol meze eşliğinde doyurucu porsiyon",
        price: 780,
      },
    ],
  },
  {
    id: "dish-ciger-sis",
    categoryId: "ana-yemekler",
    name: "Adana Ciğer Şiş & Tablacı Salatası",
    shortDescription:
      "Taze doğranmış kuzu ciğeri ve kuyruk yağı şişte; kimyon, pul biber, bol sumaklı soğan, nane ve sıcak lavaş eşliğinde.",
    description:
      "Adana sabah kahvaltısından gece ocakbaşına kadar vazgeçilmez olan kuzu ciğer şiş; taze küp doğranıp ince şişlere kuyruk yağı ile dizilir, harlı mangal ateşinde saniyeler içinde pişirilerek sıcak lavaş üzerinde servis edilir.",
    ingredients: [
      "Taze Kuzu Ciğeri",
      "Kuyruk Yağı",
      "Kimyon & Acı Pul Biber",
      "Sumaklı Soğan & Nane",
      "Tablacı Salatası",
    ],
    allergens: ["Gluten"],
    price: 430,
    currency: "₺",
    prepTimeMinutes: 10,
    calories: 560,
    imageUrl:
      "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=1100&q=85",
    tags: ["popular", "chef", "spicy"],
    inStock: true,
    isChefDailySpecial: true,
    chefRecommendationNote:
      "Sipariş anında pişirilir; üzerine taze kimyon ve acı pul biber serperek servis edilmesini öneririz.",
    portions: [
      {
        id: "single",
        label: "Tek Porsiyon (6 Şiş)",
        description: "Tablacı salatası ve sıcak lavaş ile",
        price: 430,
      },
      {
        id: "birbucuk",
        label: "1.5 Porsiyon (9 Şiş)",
        description: "Ekstra soğan piyazı ve köz biber ile",
        price: 620,
      },
    ],
  },
  {
    id: "dish-short-rib",
    categoryId: "ana-yemekler",
    name: "14 Saat Ağır Ateş Dana Kaburga",
    shortDescription:
      "Kemikli dana kaburga, isli kemer patlıcanı beğendi, nar özlü kemik suyu çektirmesi.",
    description:
      "Düşük ısıdaki odun fırınında 14 saat boyunca kök sebzelerle ağır ağır pişirilen dana kaburga; meşe közünde yakılmış patlıcan beğendi ve nar ekşisiyle dengelenmiş kemik suyu sosuyla sunulur.",
    ingredients: [
      "Dana Kaburga",
      "Köz Kemer Patlıcanı",
      "Nar Özlü Demi-Glace",
      "Çıtır Pırasa",
      "Taze Biberiye",
    ],
    allergens: ["Süt Ürünleri", "Gluten"],
    price: 1280,
    currency: "₺",
    prepTimeMinutes: 20,
    calories: 790,
    imageUrl:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1100&q=85",
    tags: ["popular", "chef"],
    inStock: true,
    isChefDailySpecial: false,
    featuredOnHome: true,
    showcaseStage: {
      kicker: "İMZA SAHNE 01 · AĞIR ATEŞ",
      backdropWord: "ODUN ATEŞİ",
      moodMode: "dark",
      pairingNote: "14 saat meşe fırını · İsli kemer patlıcanı beğendi ile",
    },
    chefRecommendationNote:
      "Geleneksel beğendiyi ağır ateşte çektirilmiş nar ekşili kemik suyuyla dengeliyoruz.",
    portions: [
      {
        id: "std",
        label: "Standart Porsiyon (260g)",
        description: "İsli beğendi yatağında tek kişilik servis",
        price: 1280,
      },
      {
        id: "grand",
        label: "Paylaşımlık Kemikli Kaburga (520g)",
        description: "İki kişilik masada kesim ve fırın kök sebzeler ile",
        price: 2350,
      },
    ],
  },
  {
    id: "dish-stone-oven-lamb",
    categoryId: "tas-firin",
    name: "Taş Fırında Kuzu İncik & İsli Firik",
    shortDescription:
      "Bakır güveçte ağır fırınlanmış Trakya kuzu incik, Gaziantep firik pilavı ve kavrulmuş badem.",
    description:
      "400 derecelik taş fırının dinlenen kor ısısında mühürlenip kendi suyunda lokum kıvamına getirilen kuzu incik; yeşil firik bulguru, kavrulmuş badem ve arpacık soğan ile servis edilir.",
    ingredients: [
      "Trakya Kuzu İncik",
      "İsli Firik Bulguru",
      "Kavrulmuş Badem",
      "Arpacık Soğan",
      "Dağ Kekiği",
    ],
    allergens: ["Gluten", "Badem"],
    price: 1160,
    currency: "₺",
    prepTimeMinutes: 22,
    calories: 810,
    imageUrl:
      "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=1100&q=85",
    tags: ["chef", "popular"],
    inStock: true,
    isChefDailySpecial: false,
    featuredOnHome: true,
    showcaseStage: {
      kicker: "İMZA SAHNE 02 · TAŞ TABAN 400°C",
      backdropWord: "TAŞ FIRIN",
      moodMode: "light",
      pairingNote: "Bakır sahanda ağır fırınlama · Antep isli firik bulguru",
    },
    portions: [
      {
        id: "single",
        label: "Tek Kişilik Bakır Sahan (280g)",
        description: "İsli firik pilavı üzerinde bütün incik",
        price: 1160,
      },
      {
        id: "table",
        label: "Masa Ortası Güveç (580g)",
        description: "İki-üç kişilik paylaşımlık çift incik sunumu",
        price: 2150,
      },
    ],
  },
  {
    id: "dish-grilled-octopus",
    categoryId: "baslangiclar",
    name: "Meşe Közünde Karaburun Ahtapotu",
    shortDescription:
      "İsli nohut püresi, közde mühürlenmiş ahtapot kolu, kapari çiçeği ve rezene yağı.",
    description:
      "Ağır ateşte yumuşatıldıktan sonra meşe korunda dışına çıtır kabuk kazandırılan Ege ahtapotu; odun dumanıyla tütsülenmiş humus ve rezene aromalı soğuk sıkım zeytinyağı ile.",
    ingredients: [
      "Karaburun Ahtapotu",
      "İsli Nohut Püresi",
      "Kapari Çiçeği",
      "Rezene Yağı",
      "Kırmızı Soğan Turşusu",
    ],
    allergens: ["Deniz Ürünleri", "Susam"],
    price: 740,
    currency: "₺",
    prepTimeMinutes: 14,
    calories: 340,
    imageUrl:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1100&q=85",
    tags: ["chef", "gluten-free"],
    inStock: true,
    featuredOnHome: true,
    showcaseStage: {
      kicker: "İMZA SAHNE 03 · KIYI & KÖZ",
      backdropWord: "KARABURUN",
      moodMode: "dark",
      pairingNote: "Glutensiz deniz başlangıcı · Erken hasat rezene yağı",
    },
    portions: [
      {
        id: "starter",
        label: "Başlangıç Porsiyonu (160g)",
        description: "İsli nohut püresi üzerinde tek kol",
        price: 740,
      },
      {
        id: "double",
        label: "Paylaşımlık Çift Kol (290g)",
        description: "Masa ortası geniş sunum ve köz limon",
        price: 1220,
      },
    ],
  },
  {
    id: "dish-burrata-fig",
    categoryId: "baslangiclar",
    name: "Köz Siyah İncir & Manda Burrata",
    shortDescription:
      "Kırklareli manda burrata, taş fırında karamelize siyah incir, boz Antep fıstığı ve yıllandırılmış balzamik.",
    description:
      "Her sabah Trakya'dan ulaşan taze manda burrata; odun fırınında hafifçe karamelize edilmiş Aydın siyah inciri, kavrulmuş boz fıstık içi ve erken hasat Ayvalık zeytinyağı ile servis edilir.",
    ingredients: [
      "Manda Burrata",
      "Aydın Siyah İnciri",
      "Boz Antep Fıstığı",
      "Yabani Roka",
      "12 Yıllık Balzamik",
    ],
    allergens: ["Süt Ürünleri", "Antep Fıstığı"],
    price: 560,
    currency: "₺",
    prepTimeMinutes: 10,
    calories: 380,
    imageUrl:
      "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=1100&q=85",
    tags: ["popular", "vegetarian", "gluten-free"],
    inStock: true,
    featuredOnHome: true,
    showcaseStage: {
      kicker: "İMZA SAHNE 04 · MANDIRA & BOSTAN",
      backdropWord: "MEVSİM HASADI",
      moodMode: "light",
      pairingNote: "Kırklareli manda sütü · Karamelize Aydın inciri",
    },
    portions: [
      {
        id: "single",
        label: "Tek Kişilik Sunum (150g)",
        description: "Glutensiz veya ekşi mayalı kızarmış ekmek tercihiyle",
        price: 560,
      },
      {
        id: "sharing",
        label: "Paylaşımlık Tabak (280g)",
        description: "İki-üç kişilik burrata ve sıcak taş fırın focaccia ile",
        price: 880,
      },
    ],
  },
  {
    id: "dish-spicy-shrimp-casserole",
    categoryId: "baslangiclar",
    name: "Taş Fırında Acılı Tereyağlı Karides",
    shortDescription:
      "Toprak güveçte yayık tereyağı, konfi sarımsak ve pul Arnavut biberiyle fokurdayan Ege karidesi.",
    description:
      "Odun fırınının yüksek ısısında toprak sahanda pişirilen çimçim Ege karidesleri; kavrulmuş sarımsak dilimleri, kurutulmuş Arnavut biberi ve limon kabuğu rendesiyle sunulur.",
    ingredients: [
      "Ege Karidesi",
      "Yayık Tereyağı",
      "Arnavut Biberi",
      "Konfi Sarımsak",
      "Taze Kişniş",
    ],
    allergens: ["Kabuklu Deniz Ürünleri", "Süt Ürünleri"],
    price: 620,
    currency: "₺",
    prepTimeMinutes: 12,
    calories: 430,
    imageUrl:
      "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?auto=format&fit=crop&w=1100&q=85",
    tags: ["spicy", "gluten-free"],
    inStock: true,
    portions: [
      {
        id: "std",
        label: "Başlangıç Güveç (180g)",
        description: "Sıcak toprak sahanda servis",
        price: 620,
      },
      {
        id: "large",
        label: "Paylaşımlık Büyük Sahan (310g)",
        description: "İki kişilik bol karidesli sunum",
        price: 960,
      },
    ],
  },
  {
    id: "dish-dry-aged-ribeye",
    categoryId: "ana-yemekler",
    name: "35 Gün Dinlendirilmiş Meşe Izgara Antrikot",
    shortDescription:
      "Tuz odasında 35 gün kuru dinlendirilmiş antrikot, sarımsak konfi, bebek patates ve taze otlu sos.",
    description:
      "Himalaya tuzu bloklarıyla kaplı odamızda 35 gün dinlendirilen yüksek mermer dokulu dana antrikot; akmeşe korunda mühürlenerek fırın sarımsak konfiyle sunulur.",
    ingredients: [
      "35 Gün Dry-Aged Antrikot",
      "Bebek Patates",
      "Sarımsak Konfi",
      "Taze Otlu Chimichurri",
      "Yaprak Deniz Tuzu",
    ],
    allergens: [],
    price: 1540,
    currency: "₺",
    prepTimeMinutes: 24,
    calories: 860,
    imageUrl:
      "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1100&q=85",
    tags: ["popular", "gluten-free"],
    inStock: true,
    portions: [
      {
        id: "320g",
        label: "320g Kemiksiz Kesim",
        description: "Orta-az pişirme önerisiyle",
        price: 1540,
      },
      {
        id: "480g",
        label: "480g Kemikli Özel Kesim",
        description: "Kalın kemikli kesim ve köz kuşkonmaz ile",
        price: 2190,
      },
    ],
  },
  {
    id: "dish-zirh-kebap",
    categoryId: "ana-yemekler",
    name: "Zırh Kuzusu & Urfa İsotlu Kebap",
    shortDescription:
      "Elde zırhlanmış Trakya kuzusu, güneşte kurutulmuş Urfa isotu, köz arpacık soğan ve sıcak lavaş.",
    description:
      "Sinirleri tek tek ayıklanıp elde zırhlanan kuzu ve dana eti harmanı; Urfa isot biberiyle dinlendirilip meşe korunda pişirilir, sumaklı mor soğan ve taş fırın lavaşıyla servis edilir.",
    ingredients: [
      "Zırh Kuzu Eti",
      "Urfa İsot Biberi",
      "Köz Domates & Biber",
      "Sumaklı Mor Soğan",
      "Taş Fırın Lavaş",
    ],
    allergens: ["Gluten"],
    price: 960,
    currency: "₺",
    prepTimeMinutes: 18,
    calories: 720,
    imageUrl:
      "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=1100&q=85",
    tags: ["spicy", "popular"],
    inStock: true,
    portions: [
      {
        id: "1p",
        label: "Standart Porsiyon (200g)",
        description: "Köz garnitür ve sıcak lavaş ile",
        price: 960,
      },
      {
        id: "1.5p",
        label: "1,5 Porsiyon Şef Servisi (300g)",
        description: "Ekstra şiş ve köz patlıcan söğürme ile",
        price: 1340,
      },
    ],
  },
  {
    id: "dish-sea-bass",
    categoryId: "ana-yemekler",
    name: "Safran Emülsiyonlu Olta Deniz Levreği",
    shortDescription:
      "Günlük olta levreği fileto, karamelize rezene, Ege deniz börülcesi ve safranlı limon sosu.",
    description:
      "Derisi çıtır kalacak biçimde mühürlenmiş doğal olta levreği; ılık deniz börülcesi, fırın rezene kalbi ve safranlı limon emülsiyonu eşliğinde servis edilir.",
    ingredients: [
      "Olta Deniz Levreği",
      "Deniz Börülcesi",
      "Köz Rezene",
      "Safranlı Emülsiyon",
      "Sızma Zeytinyağı",
    ],
    allergens: ["Balık", "Süt Ürünleri"],
    price: 1190,
    currency: "₺",
    prepTimeMinutes: 18,
    calories: 530,
    imageUrl:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1100&q=85",
    tags: ["gluten-free"],
    inStock: true,
    portions: [
      {
        id: "fillet",
        label: "Tek Fileto (220g)",
        description: "Deniz börülcesi ve köz rezene üzerinde",
        price: 1190,
      },
      {
        id: "whole",
        label: "Taş Fırında Bütün Levrek (650g)",
        description: "İki kişilik, masada kılçığı ayıklanarak servis edilir",
        price: 2240,
      },
    ],
  },
  {
    id: "dish-truffle-mushroom-pide",
    categoryId: "tas-firin",
    name: "Yabani Mantarlı & Trüflü Ekşi Maya Taş Fırın Pide",
    shortDescription:
      "48 saat soğuk mayalı çıtır hamur, Kazdağları mantarları, Bergama tulumu ve siyah trüf yağı.",
    description:
      "Atalık buğday unuyla 48 saat soğuk fermente edilen ince ve çıtır hamur; kestane ve istiridye mantarları, olgun Bergama tulumu, taze kekik ve siyah trüf dokunuşuyla 400°C taş tabanda pişirilir.",
    ingredients: [
      "48 Saat Ekşi Mayalı Hamur",
      "Kestane & İstiridye Mantarı",
      "Bergama Tulumu",
      "Siyah Trüf Yağı",
      "Dağ Kekiği",
    ],
    allergens: ["Gluten", "Süt Ürünleri"],
    price: 680,
    currency: "₺",
    prepTimeMinutes: 14,
    calories: 640,
    imageUrl:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1100&q=85",
    tags: ["vegetarian", "popular"],
    inStock: true,
    isChefDailySpecial: false,
    portions: [
      {
        id: "std",
        label: "Tam Boy Taş Fırın (6 Dilim)",
        description: "İnce çıtır kenarlı klasik sunum",
        price: 680,
      },
      {
        id: "extra-truffle",
        label: "Taze Mevsim Trüfü Rendeli",
        description: "Masada taze siyah trüf dilimleri ilavesiyle",
        price: 890,
      },
    ],
  },
  {
    id: "dish-kavurma-pide",
    categoryId: "tas-firin",
    name: "Odun Ateşinde Ağır Pişmiş Tiftik Etli Pide",
    shortDescription:
      "Ağır ateş dana tiftik, karamelize arpacık soğan, Kars gravyeri ve köy tereyağı.",
    description:
      "Ekşi mayalı taş fırın hamuru üzerinde ağır ateşte lif lif ayrılmış dana kaburga eti, erimiş Kars gravyeri ve fırın çıkışında sürülen yayık tereyağı ile sıcak servis edilir.",
    ingredients: [
      "Ekşi Mayalı Hamur",
      "Dana Tiftik Eti",
      "Kars Gravyeri",
      "Karamelize Soğan",
      "Yayık Tereyağı",
    ],
    allergens: ["Gluten", "Süt Ürünleri"],
    price: 790,
    currency: "₺",
    prepTimeMinutes: 15,
    calories: 760,
    imageUrl:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1100&q=85",
    tags: ["popular"],
    inStock: true,
    portions: [
      {
        id: "classic",
        label: "Standart Taş Fırın",
        description: "Kars gravyeri ve yayık tereyağı ile",
        price: 790,
      },
      {
        id: "egg",
        label: "Organik Köy Yumurtalı",
        description: "Fırın çıkışına yakın ortasında serbest gezen yumurta ile",
        price: 850,
      },
    ],
  },
  {
    id: "dish-san-sebastian",
    categoryId: "tatlilar",
    name: "Boz Fıstık Pralinli San Sebastian",
    shortDescription:
      "Karamelize kabuklu akışkan cheesecake, taş değirmen Gaziantep boz fıstık pralini.",
    description:
      "Yüksek ısıda kısa sürede fırınlanarak merkezi ipeksi bırakılan cheesecake; masada üzerine gezdirilen ılık katkısız boz Antep fıstığı pralini ile sunulur.",
    ingredients: [
      "Taze Krem Peynir",
      "Boz Antep Fıstığı Pralini",
      "Çubuk Vanilya",
      "Çiftlik Yumurtası",
    ],
    allergens: ["Süt Ürünleri", "Yumurta", "Antep Fıstığı"],
    price: 440,
    currency: "₺",
    prepTimeMinutes: 8,
    calories: 520,
    imageUrl:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=1100&q=85",
    tags: ["popular", "vegetarian", "gluten-free"],
    inStock: true,
    portions: [
      {
        id: "slice",
        label: "Tek Kişilik Dilim",
        description: "Ilık boz fıstık pralini ile",
        price: 440,
      },
      {
        id: "with-gelato",
        label: "Yanık Sütlü Dondurma Eşliğinde",
        description: "Ev yapımı yanık sütlü gelato topu ile",
        price: 540,
      },
    ],
  },
  {
    id: "dish-tahini-fondant",
    categoryId: "tatlilar",
    name: "Bozkır Tahinli Sıcak Bitter Fondan",
    shortDescription:
      "%70 bitter çikolata ve çifte kavrulmuş tahinli sıcak kek, susam krokan, yanık sütlü dondurma.",
    description:
      "Sipariş üzerine 14 dakikada taş fırın sıcaklığında pişirilen akışkan kalpli bitter çikolata ve Konya Bozkır tahini fondanı; kavrulmuş susam yaprağı ve dondurma ile.",
    ingredients: [
      "%70 Bitter Çikolata",
      "Bozkır Tahini",
      "Kavrulmuş Susam",
      "Yanık Sütlü Dondurma",
    ],
    allergens: ["Gluten", "Süt Ürünleri", "Yumurta", "Susam"],
    price: 460,
    currency: "₺",
    prepTimeMinutes: 14,
    calories: 560,
    imageUrl:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1100&q=85",
    tags: ["chef", "vegetarian"],
    inStock: true,
    portions: [
      {
        id: "single",
        label: "Tek Kişilik Sıcak Servis",
        description: "1 top yanık sütlü dondurma ile",
        price: 460,
      },
      {
        id: "sharing",
        label: "Paylaşımlık Çift Dondurmalı",
        description: "2 top dondurma ve ekstra tahin karamel ile",
        price: 560,
      },
    ],
  },
  {
    id: "dish-hibiscus-elixir",
    categoryId: "icecekler",
    name: "Soğuk Demleme Hibiskus & Bergamot Şerbeti",
    shortDescription:
      "12 saat demlenmiş hibiskus yaprağı, Akdeniz bergamot kabuğu, misket limonu ve taze biberiye.",
    description:
      "Odun ateşi tabaklarıyla eşleşmek üzere rafine şeker kullanılmadan demlenen botanik şerbet; bergamot aroması ve doğal kaynak suyu ile dengelenir.",
    ingredients: [
      "Hibiskus Çiçeği",
      "Bergamot Kabuğu",
      "Misket Limonu",
      "Taze Biberiye",
    ],
    allergens: [],
    price: 260,
    currency: "₺",
    prepTimeMinutes: 4,
    calories: 85,
    imageUrl:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1100&q=85",
    tags: ["vegetarian", "gluten-free"],
    inStock: true,
    portions: [
      {
        id: "glass",
        label: "Kadeh (300 ml)",
        description: "Tek kişilik soğuk sunum",
        price: 260,
      },
      {
        id: "carafe",
        label: "Masa Karafı (900 ml)",
        description: "Üç-dört kişilik paylaşımlık karaf",
        price: 680,
      },
    ],
  },
  {
    id: "dish-pistachio-affogato",
    categoryId: "icecekler",
    name: "Boz Fıstıklı Espresso Affogato",
    shortDescription:
      "Çift çekim Etiyopya espresso, artizan vanilyalı gelato ve kavrulmuş fıstık içi.",
    description:
      "Taze kavrulmuş Etiyopya çekirdeklerinden çekilen sıcak double espresso, ev yapımı vanilyalı gelato ve kavrulmuş boz fıstık parçalarıyla sunulur.",
    ingredients: [
      "Double Espresso",
      "Vanilyalı Gelato",
      "Boz Antep Fıstığı",
    ],
    allergens: ["Süt Ürünleri", "Antep Fıstığı"],
    price: 240,
    currency: "₺",
    prepTimeMinutes: 4,
    calories: 210,
    imageUrl:
      "https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?auto=format&fit=crop&w=1100&q=85",
    tags: ["vegetarian", "gluten-free"],
    inStock: true,
    portions: [
      {
        id: "classic",
        label: "Klasik",
        description: "Tek top gelato ve double espresso",
        price: 240,
      },
      {
        id: "praline",
        label: "Fıstık Pralin Katmanlı",
        description: "Çift top gelato ve fincan tabanında fıstık ezmesi ile",
        price: 320,
      },
    ],
  },
  {
    id: "dish-menemen",
    categoryId: "kahvaltilar",
    name: "Bakır Sahanda Menemen",
    shortDescription:
      "Taze köy domatesi, sivri biber, tereyağında çırpılmış serbest gezen yumurta ve isteğe göre eski kaşar.",
    description:
      "Taş fırından sıcak çıkan ekşi maya ekmek dilimleri eşliğinde bakır sahanda sıcak servis edilen klasik menemen.",
    ingredients: ["Köy Domatesi", "Sivri Biber", "Tereyağı", "Gezen Tavuk Yumurtası"],
    allergens: ["Yumurta", "Süt Ürünleri"],
    price: 220,
    currency: "₺",
    prepTimeMinutes: 12,
    calories: 380,
    imageUrl:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=85",
    tags: ["popular", "vegetarian"],
    inStock: true,
    portions: [
      {
        id: "classic",
        label: "Klasik Menemen",
        description: "Ekşi maya ekmek ile tek kişilik sahan",
        price: 220,
      },
      {
        id: "cheese",
        label: "Kaşarlı Menemen",
        description: "İlave eski kaşar peyniri ile",
        price: 245,
      },
    ],
  },
  {
    id: "dish-kuymak",
    categoryId: "kahvaltilar",
    name: "Trabzon Tereyağlı Kuymak",
    shortDescription:
      "Fırınlanmış mısır unu, yayla tereyağı ve bolca uzayan kolot peyniriyle sıcak kahvaltı klasiği.",
    description:
      "Ağır ateşte bakır tavada köpürtülen gerçek Trabzon yayla tereyağı ve kolot peyniri ile hazırlanır.",
    ingredients: ["Mısır Unu", "Yayla Tereyağı", "Kolot Peyniri"],
    allergens: ["Süt Ürünleri"],
    price: 210,
    currency: "₺",
    prepTimeMinutes: 14,
    calories: 520,
    imageUrl:
      "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=900&q=85",
    tags: ["chef", "vegetarian"],
    inStock: true,
    portions: [
      {
        id: "single",
        label: "Tek Kişilik Sahan",
        description: "Sıcak ekmek sepeti ile",
        price: 210,
      },
      {
        id: "sharing",
        label: "İki Kişilik Sahan",
        description: "Masaya paylaşımlık büyük sahan",
        price: 360,
      },
    ],
  },
  {
    id: "dish-omlet",
    categoryId: "kahvaltilar",
    name: "Sucuklu Yumurta & Sıcak Börek",
    shortDescription:
      "Kasap sucuğuyla sahanda yumurta, çıtır sigara böreği ve mevsim yeşillikleri.",
    description:
      "Günlük kasap sucuğu, köy tereyağında pişen çift yumurta ve yanında iki adet sıcak peynirli sigara böreği.",
    ingredients: ["Kasap Sucuğu", "Yumurta", "Beyaz Peynir", "Yeşillik"],
    allergens: ["Yumurta", "Gluten", "Süt Ürünleri"],
    price: 240,
    currency: "₺",
    prepTimeMinutes: 10,
    calories: 540,
    imageUrl:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85",
    tags: ["popular"],
    inStock: true,
    portions: [
      {
        id: "std",
        label: "Standart Servis",
        description: "2 yumurta ve 2 sigara böreği ile",
        price: 240,
      },
    ],
  },
  {
    id: "dish-bazlama-tost",
    categoryId: "tost-atistirmalik",
    name: "Conqueror Bazlama Karışık Tost",
    shortDescription:
      "El yapımı yumuşak bazlama ekmeğinde kasap sucuk, eriyen kaşar peyniri, kekik ve patates kızartması.",
    description:
      "Tereyağı ile döküm ızgarada mühürlenen sıcak bazlama ekmeğinde bol malzemeli karışık tost; baharatlı patates kızartması ve söğüş ile.",
    ingredients: ["Bazlama Ekmeği", "Kasap Sucuk", "Kaşar Peyniri", "Tereyağı"],
    allergens: ["Gluten", "Süt Ürünleri"],
    price: 240,
    currency: "₺",
    prepTimeMinutes: 10,
    calories: 610,
    imageUrl:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=85",
    tags: ["popular"],
    inStock: true,
    portions: [
      {
        id: "mix",
        label: "Karışık Bazlama Tost",
        description: "Patates kızartması ve söğüş tabağı ile",
        price: 240,
      },
      {
        id: "cheese",
        label: "Kaşarlı Bazlama Tost",
        description: "Vejetaryen seçenek, bol eski kaşar ile",
        price: 215,
      },
    ],
  },
  {
    id: "dish-crispy-basket",
    categoryId: "tost-atistirmalik",
    name: "Çıtır Paylaşım Sepeti",
    shortDescription:
      "Çıtır tavuk şeritleri, soğan halkası, sigara böreği, baharatlı patates ve iki özel dip sos.",
    description:
      "Arkadaş buluşmalarının ve maç akşamlarının favorisi sıcak çıtır tabak; ballı hardal ve sarımsaklı aioli sos ile.",
    ingredients: ["Tavuk Şerit", "Parmak Patates", "Soğan Halkası", "Sigara Böreği"],
    allergens: ["Gluten", "Yumurta", "Süt Ürünleri"],
    price: 340,
    currency: "₺",
    prepTimeMinutes: 12,
    calories: 890,
    imageUrl:
      "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=85",
    tags: ["popular"],
    inStock: true,
    portions: [
      {
        id: "std",
        label: "Paylaşımlık Sepet",
        description: "2-3 kişilik bol porsiyon",
        price: 340,
      },
    ],
  },
  {
    id: "dish-big-burger",
    categoryId: "burgerler",
    name: "Conqueror Big Boss Burger",
    shortDescription:
      "160g ev yapımı dana köfte, 100g ızgara jülyen et, cheddar peyniri, karamelize soğan ve özel sos.",
    description:
      "Brioche burger ekmeğinde çıtır marul, kornişon turşu, eriyen cheddar ve baharatlı parmak patates ile servis edilir.",
    ingredients: ["Dana Köfte", "Jülyen Et", "Cheddar", "Karamelize Soğan", "Brioche"],
    allergens: ["Gluten", "Süt Ürünleri", "Yumurta", "Susam"],
    price: 390,
    currency: "₺",
    prepTimeMinutes: 15,
    calories: 920,
    imageUrl:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    tags: ["popular", "chef"],
    inStock: true,
    isChefDailySpecial: false,
    portions: [
      {
        id: "std",
        label: "Tek Menü (Patates & Sos ile)",
        description: "160g köfte + 100g jülyen et",
        price: 390,
      },
      {
        id: "double",
        label: "Double Köfte Menü",
        description: "Ekstra köfte ve ekstra cheddar ile",
        price: 490,
      },
    ],
  },
  {
    id: "dish-chicken-wrap",
    categoryId: "burgerler",
    name: "Izgara Tavuklu & Cheddarlı Wrap",
    shortDescription:
      "Lavaşta marine edilmiş tavuk göğsü, renkli biberler, mantar, cheddar ve trüflü mayonez.",
    description:
      "Yüksek ateşte sotelenmiş sebze ve tavuk şeritlerinin sıcak lavaş içinde mühürlenmesiyle hazırlanır; patates kızartması eşlik eder.",
    ingredients: ["Tavuk Göğsü", "Kapya Biber", "Mantar", "Cheddar", "Lavaş"],
    allergens: ["Gluten", "Süt Ürünleri"],
    price: 350,
    currency: "₺",
    prepTimeMinutes: 14,
    calories: 690,
    imageUrl:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=900&q=85",
    tags: ["spicy"],
    inStock: true,
    portions: [
      {
        id: "std",
        label: "Standart Wrap Menü",
        description: "Patates kızartması ve sos ile",
        price: 350,
      },
    ],
  },
  {
    id: "dish-waffle",
    categoryId: "tatlilar",
    name: "Conqueror Çikolatalı Waffle",
    shortDescription:
      "Sıcak Belçika hamuru üzerinde sütlü-bitter çikolata, taze çilek, muz, fındık ve antep fıstığı.",
    description:
      "Sipariş anında pişirilen çıtır-yumuşak waffle hamuru, günlük mevsim meyveleri ve bol çikolata soslarıyla hazırlanır.",
    ingredients: ["Waffle Hamuru", "Belçika Çikolatası", "Çilek", "Muz", "Fındık"],
    allergens: ["Gluten", "Süt Ürünleri", "Yumurta", "Kuruyemiş"],
    price: 350,
    currency: "₺",
    prepTimeMinutes: 10,
    calories: 740,
    imageUrl:
      "https://images.unsplash.com/photo-1562376552-0d160a2f238d?auto=format&fit=crop&w=900&q=85",
    tags: ["popular", "vegetarian"],
    inStock: true,
    portions: [
      {
        id: "classic",
        label: "Klasik Waffle",
        description: "Çilek, muz, çift çikolata ve fıstık ile",
        price: 350,
      },
      {
        id: "icecream",
        label: "Dondurmalı Waffle",
        description: "1 top vanilyalı dondurma ilavesiyle",
        price: 385,
      },
    ],
  },
  {
    id: "dish-turkish-coffee",
    categoryId: "icecekler",
    name: "Közde Türk Kahvesi",
    shortDescription:
      "Orta kavrulmuş taze çekilmiş Türk kahvesi; lokum ve soğuk su eşliğinde fincanda.",
    description:
      "Ağır ateşte bol köpüklü pişirilen klasik Türk kahvesi; sade, orta veya şekerli olarak hazırlanır.",
    ingredients: ["Taze Çekilmiş Arabica Türk Kahvesi", "Lokum"],
    allergens: [],
    price: 120,
    currency: "₺",
    prepTimeMinutes: 5,
    calories: 15,
    imageUrl:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=85",
    tags: ["popular", "vegetarian", "gluten-free"],
    inStock: true,
    portions: [
      {
        id: "single",
        label: "Tek Fincan (Sade / Orta / Şekerli)",
        description: "Geleneksel lokum ikramı ile",
        price: 120,
      },
      {
        id: "double",
        label: "Duble Türk Kahvesi",
        description: "Geniş fincanda çift porsiyon",
        price: 170,
      },
    ],
  },
  {
    id: "dish-ice-latte",
    categoryId: "icecekler",
    name: "Ice Latte",
    shortDescription:
      "Taze çift çekim espresso, soğuk süt ve kristal buz küpleri ile ferahlatıcı kahve.",
    description:
      "Özel kavrum çekirdeklerle hazırlanan soğuk sütlü espresso; isteğe göre badem veya yulaf sütüyle servis edilir.",
    ingredients: ["Espresso", "Soğuk Süt", "Buz"],
    allergens: ["Süt Ürünleri"],
    price: 170,
    currency: "₺",
    prepTimeMinutes: 3,
    calories: 120,
    imageUrl:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85",
    tags: ["popular", "vegetarian", "gluten-free"],
    inStock: true,
    portions: [
      {
        id: "std",
        label: "Standart (350 ml)",
        description: "Tam yağlı veya laktozsuz süt ile",
        price: 170,
      },
      {
        id: "oat",
        label: "Yulaf / Badem Sütlü",
        description: "Bitkisel süt alternatifiyle",
        price: 200,
      },
    ],
  },
  {
    id: "dish-cool-lime",
    categoryId: "icecekler",
    name: "Cool Lime & Taze Nane",
    shortDescription:
      "Misket limonu özü, ezilmiş taze nane yaprakları ve buzlu ferahlatıcı soğuk içecek.",
    description:
      "Yaz-kış ferahlık sunan ev yapımı narenciye ve nane karışımı.",
    ingredients: ["Misket Limonu", "Taze Nane", "Doğal Şurup", "Buz"],
    allergens: [],
    price: 195,
    currency: "₺",
    prepTimeMinutes: 3,
    calories: 95,
    imageUrl:
      "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=900&q=85",
    tags: ["new", "vegetarian", "gluten-free"],
    inStock: true,
    portions: [
      {
        id: "glass",
        label: "Büyük Bardak (400 ml)",
        description: "Bol buz ve taze lime dilimi ile",
        price: 195,
      },
    ],
  },
];

export const CHEF_PROFILE: ChefProfile = {
  name: "Kerem Soylu",
  role: "Kurucu Ortak & Baş Şef",
  portraitUrl:
    "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1100&q=85",
  quote:
    "İyi mutfak gürültü yapmaz; doğru mevsimde hasat edilmiş bir malzemenin taş fırın ve meşe koruyla kurduğu sakin ilişkiden doğar.",
  biography: [
    "İstanbul doğumlu Kerem Soylu, Paris ve Londra'daki açık ateş odaklı mutfaklarda on bir yıl çalıştıktan sonra 2023 sonbaharında Karaköy Boğazkesen'e döndü.",
    "1890 yapımı bu tarihi taş handa; küçük ölçekli yerel çiftçiler, geleneksel mandıralar ve kıyı balıkçılarıyla doğrudan çalışarak Anadolu malzeme belleğini çağdaş tekniklerle kayda geçiriyor.",
  ],
  credentials: [
    "Paris & Londra Açık Ateş Mutfakları — 2012–2023",
    "Doğrudan Tedarik — 42 Yerel Çiftlik, Mandıra ve Kıyı Kooperatifi",
    "Mutfak Disiplini — Akmeşe Izgarası, 400°C Taş Fırın & Doğal Fermantasyon",
  ],
};

export const ATMOSPHERE_PILLARS: AtmospherePillar[] = [
  {
    id: "hearth",
    title: "Açık Ateş Tezgahı",
    subtitle: "12 Koltuk · Ocak Karşısı",
    description:
      "Bakır davlumbazlı akmeşe ızgarasının ve taş fırının hemen karşısında konumlanan ceviz tezgah; ateşin ritmini ve tabakların son dokunuşlarını yakından izlemek isteyen misafirler için ayrılmıştır.",
  },
  {
    id: "hall",
    title: "Tuğla Tonozlu Ana Salon",
    subtitle: "1890 Yapımı Taş Kemerler",
    description:
      "Orijinal Horasan harçlı duvarlar, doğal keten örtüler, el tornası seramikler ve ses yutucu akustik düzenlemeyle uzun akşam yemeklerine dingin bir zemin sunar.",
  },
  {
    id: "cellar",
    title: "Mahzen Özel Davet Odası",
    subtitle: "8–16 Misafir · Kapalı Sofra",
    description:
      "Alt kattaki taş kemerli eski mahzen; tek bir uzun masa etrafında özel kutlamalar, tadım davetleri ve iş yemekleri için bağımsız servis ekibiyle hizmet verir.",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-1",
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85",
    alt: "Conqueror taş kemerli ana yemek salonu",
    title: "Ana Yemek Salonu",
    caption: "1890 yapımı taş tonozlar altında masalar arası geniş mesafeli akşam düzeni.",
    category: "Mekan",
  },
  {
    id: "gal-2",
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=85",
    alt: "Açık meşe ateşi mutfağı ve servis pası",
    title: "Açık Ateş ve Taş Fırın Pası",
    caption: "Akşam servisi boyunca canlı çalışan akmeşe ızgarası ve tabaklama tezgahı.",
    category: "Mutfak",
  },
  {
    id: "gal-3",
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=85",
    alt: "14 saat ağır ateş dana kaburga sunumu",
    title: "14 Saat Dana Kaburga",
    caption: "İsli kemer patlıcanı beğendi üzerinde ağır ateş kaburga.",
    category: "Tabaklar",
  },
  {
    id: "gal-4",
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=85",
    alt: "Mahzen özel tadım odası masa düzeni",
    title: "Mahzen Özel Oda",
    caption: "On altı misafire kadar tek masa etrafında kurgulanan özel davet salonu.",
    category: "Mekan",
  },
  {
    id: "gal-5",
    src: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1400&q=85",
    alt: "Meşe korunda dinlendirilmiş antrikot pişirme anı",
    title: "Akmeşe Koru",
    caption: "35 gün tuz odasında dinlendirilmiş antrikotun yüksek ısıda mühürlenmesi.",
    category: "Mutfak",
  },
  {
    id: "gal-6",
    src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1400&q=85",
    alt: "400 derece taş fırından çıkan ekşi mayalı pide",
    title: "400°C Taş Taban",
    caption: "48 saat soğuk fermente hamurla pişirilen yabani mantarlı taş fırın lezzeti.",
    category: "Tabaklar",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-1",
    guestName: "Selin Karahan",
    guestTitle: "Gastronomi Yazarı",
    category: "Akşam Yemeği",
    visitDate: "Aralık 2026",
    quote:
      "Karaköy'de uzun süredir bu kadar sakin ve kendinden emin bir mutfak görmemiştim. 14 saat pişmiş kaburganın altındaki isli beğendinin dengesi çok iyi çalışılmış.",
  },
  {
    id: "rev-2",
    guestName: "Emre Yalçın",
    guestTitle: "Mimar",
    category: "Akşam Yemeği",
    visitDate: "Kasım 2026",
    quote:
      "Taş tonozların akustiği öyle dengeli korunmuş ki salon doluyken bile masanızdaki sohbeti sesinizi yükseltmeden sürdürebiliyorsunuz. Açık ateş tezgahını izlemek başlı başına keyif.",
  },
  {
    id: "rev-3",
    guestName: "Zeynep & Mert Aydın",
    guestTitle: "Müdavim Misafir",
    category: "Kahvaltı",
    visitDate: "Aralık 2026",
    quote:
      "Cumartesi sabahı taş fırından sıcak çıkan ekşi mayalı pideler, Kırklareli kaymağı ve erken hasat Ayvalık zeytinyağıyla İstanbul'daki en nitelikli hafta sonu kahvaltı sofrası.",
  },
  {
    id: "rev-4",
    guestName: "Canan Demirtaş",
    guestTitle: "Editör",
    category: "Kahvaltı",
    visitDate: "Ekim 2026",
    quote:
      "Serpme karmaşası yerine her ürünün hangi köyden geldiği belli olan özenli bir sabah menüsü kurmuşlar. Odun fırınında pişen sıcak otlu börek ve demleme çay harikaydı.",
  },
  {
    id: "rev-5",
    guestName: "Murat Erdem",
    guestTitle: "Yönetici Ortak",
    category: "Özel Davet",
    visitDate: "Aralık 2026",
    quote:
      "On iki kişilik yurt dışı heyetimizi alt kattaki mahzen odasında ağırladık. Taş fırın kuzu incik ve boz fıstıklı San Sebastian tüm masadan tam not aldı.",
  },
  {
    id: "rev-6",
    guestName: "Defne Sönmez",
    guestTitle: "Etkinlik Küratörü",
    category: "Özel Davet",
    visitDate: "Kasım 2026",
    quote:
      "Yıldönümü yemeğimiz için mahzen bölümünü seçtik. Servis ekibinin her tabağın hikayesini abartısız ve bilgili bir dille aktarması geceyi unutulmaz kıldı.",
  },
];

export const INITIAL_RESERVATIONS: ReservationRecord[] = [
  {
    id: "res-101",
    referenceCode: "CNQ-0103-4821",
    fullName: "Ahmet Vural",
    email: "ahmet.vural@ornek.com",
    phone: "0532 411 22 90",
    date: "2027-01-03",
    time: "19:30",
    guests: "4",
    seatingArea: "main-hall",
    specialRequests: "Pencere kenarı sakin masa, 1 misafirimiz glutensiz besleniyor.",
    status: "onaylandi",
    submittedAt: "2027-01-01T14:20:00.000Z",
  },
  {
    id: "res-102",
    referenceCode: "CNQ-0104-7390",
    fullName: "Elif Soydan",
    email: "elif.soydan@ornek.com",
    phone: "0544 892 10 34",
    date: "2027-01-04",
    time: "20:00",
    guests: "2",
    seatingArea: "chefs-counter",
    specialRequests: "Yıldönümü yemeği, açık ateş tezgahında yan yana iki koltuk.",
    status: "beklemede",
    submittedAt: "2027-01-01T17:45:00.000Z",
  },
  {
    id: "res-103",
    referenceCode: "CNQ-0106-5104",
    fullName: "Kerim Başar",
    email: "k.basar@ornek.com",
    phone: "0533 605 78 12",
    date: "2027-01-06",
    time: "20:30",
    guests: "10",
    seatingArea: "cellar",
    specialRequests: "Mahzen özel odası kurumsal akşam yemeği.",
    status: "beklemede",
    submittedAt: "2027-01-01T19:10:00.000Z",
  },
];

export const INITIAL_CONTACTS: ContactRecord[] = [
  {
    id: "cnt-201",
    ticketId: "MSG-38412",
    fullName: "Berna Yılmaz",
    email: "berna@dergi.com",
    phone: "0530 222 19 84",
    topic: "press",
    message: "Ocak ayı gastronomi sayımız için Şef Kerem Soylu ile taş fırın teknikleri üzerine kısa bir söyleşi ve fotoğraf çekimi planlamak isteriz.",
    isResolved: false,
    submittedAt: "2027-01-01T11:30:00.000Z",
  },
  {
    id: "cnt-202",
    ticketId: "MSG-38489",
    fullName: "Hakan Çelik",
    email: "hakan.celik@sirket.com",
    phone: "0532 718 44 09",
    topic: "private-dining",
    message: "15 Ocak Cuma akşamı 14 kişilik yönetim kurulu yemeğimiz için mahzen odası müsaitliği ve sabit tadım menüsü fiyat bilgisini paylaşabilir misiniz?",
    isResolved: false,
    submittedAt: "2027-01-01T16:05:00.000Z",
  },
];

export const INITIAL_STAFF: StaffMember[] = [
  {
    id: "stf-1",
    name: "Fatih Sarıbıyık",
    email: "fatih@conqueroristanbul.com",
    title: "Restoran Sahibi & Kurucu",
    role: "admin",
  },
  {
    id: "stf-2",
    name: "Kerem Soylu",
    email: "kerem@conqueroristanbul.com",
    title: "Baş Şef (Executive Chef)",
    role: "admin",
  },
  {
    id: "stf-3",
    name: "Deniz Aksoy",
    email: "mutfak@conqueroristanbul.com",
    title: "Sous Chef & Menü Editörü",
    role: "editor",
  },
  {
    id: "stf-4",
    name: "Merve Kılıç",
    email: "servis@conqueroristanbul.com",
    title: "Vardiya & Stok Sorumlusu",
    role: "editor",
  },
];

export const RESERVATION_TIME_SLOTS = [
  { value: "12:30", label: "12:30 — Öğle Servisi" },
  { value: "13:30", label: "13:30 — Öğle Servisi" },
  { value: "14:30", label: "14:30 — Geç Öğle" },
  { value: "18:30", label: "18:30 — Akşam İlk Oturum" },
  { value: "19:30", label: "19:30 — Akşam Servisi" },
  { value: "20:00", label: "20:00 — Akşam Servisi" },
  { value: "20:30", label: "20:30 — Akşam İkinci Oturum" },
  { value: "21:30", label: "21:30 — Geç Akşam" },
];

export const GUEST_COUNT_OPTIONS = [
  { value: "1", label: "1 Misafir" },
  { value: "2", label: "2 Misafir" },
  { value: "3", label: "3 Misafir" },
  { value: "4", label: "4 Misafir" },
  { value: "5", label: "5 Misafir" },
  { value: "6", label: "6 Misafir" },
  { value: "8", label: "7–8 Misafir" },
  { value: "10", label: "9–12 Misafir (Mahzen Odası)" },
];

export const SEATING_AREA_OPTIONS = [
  {
    id: "main-hall",
    label: "Tuğla Tonozlu Ana Salon",
    description: "Geniş aralıklı keten örtülü masalar ve sakin akustik",
  },
  {
    id: "chefs-counter",
    label: "Açık Ateş Tezgahı",
    description: "Meşe ızgarasını ve taş fırını doğrudan gören ceviz tezgah",
  },
  {
    id: "cellar",
    label: "Mahzen Bölümü",
    description: "Daha loş ve mahrem akşam yemekleri için alt salon",
  },
];

export const CONTACT_TOPICS = [
  { value: "private-dining", label: "Mahzen Odası & Özel Grup Yemeği (8–16 Misafir)" },
  { value: "dietary", label: "Menü İçeriği & Alerjen Bilgisi" },
  { value: "press", label: "Basın & Editoryal İletişim" },
  { value: "feedback", label: "Ziyaret Notu & Geri Bildirim" },
  { value: "careers", label: "Mutfak ve Salon Ekibi Başvurusu" },
];
