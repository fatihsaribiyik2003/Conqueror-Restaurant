import type {
  AtmospherePillar,
  ChefProfile,
  DishItem,
  GalleryPhoto,
  MenuCategory,
  OpeningScheduleRow,
  RestaurantBrand,
  Testimonial,
} from "@/types/restaurant";

export const RESTAURANT_BRAND: RestaurantBrand = {
  name: "Conqueror Istanbul",
  shortName: "CONQUEROR",
  slogan: "Ateşin Hafızası, Anadolu'nun Mevsimi",
  heroSubheadline:
    "Karaköy'ün tarihi taş dokusunda; meşe odunu ateşi, yerel küçük üreticilerin mahsulleri ve çağdaş Avrupa tekniğiyle kurgulanan rafine bir akşam yemeği deneyimi.",
  heroImageUrl:
    "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1800&q=85",
  introHeadline: "Londra ve Paris'in Çağdaş Tekniği, İstanbul'un Ruhunda Buluşuyor",
  introParagraphs: [
    "Conqueror Istanbul, 19. yüzyıldan kalma yüksek tavanlı bir Karaköy hanının içinde, Anadolu mutfak mirasını yalın ve zarif bir dille yeniden yorumlamak üzere kuruldu.",
    "Mutfağımızın kalbinde canlı meşe ve zeytin odunu ateşi yer alır. Ayvalık'tan erken hasat zeytinyağları, Trakya'dan dinlendirilmiş etler, Gaziantep'ten boz fıstık ve Ege kıyı balıkçılarından günlük gelen deniz mahsulleri her mevsim değişen menümüzü şekillendirir.",
  ],
  address: "Kemankeş Karamustafapaşa Mah. Boğazkesen Cad. No: 42, Karaköy / Beyoğlu, İstanbul",
  district: "Karaköy • Tarihi Yarımada Manzaralı Teras & Ana Salon",
  phone: "+90 (212) 244 14 53",
  email: "rezervasyon@conqueroristanbul.com",
  coordinatesLabel: "41.0256° K, 28.9784° D • Karaköy İskelesi'ne 4 dk yürüyüş mesafesi",
  googleMapsUrl: "https://maps.google.com/?q=41.0256,28.9784",
  dressCode: "Smart Casual (Zarif Günlük)",
  valetInfo: "Boğazkesen girişimizde akşam servisi boyunca özel vale hizmetimiz mevcuttur.",
};

export const OPENING_HOURS: OpeningScheduleRow[] = [
  {
    id: "tue-thu",
    days: "Salı – Perşembe",
    hours: "12:00 – 15:30 • 18:30 – 23:30",
    note: "Öğle à la carte ve akşam tadım servisi",
  },
  {
    id: "fri-sat",
    days: "Cuma – Cumartesi",
    hours: "12:00 – 16:00 • 18:30 – 00:30",
    note: "Şefin ateş tezgahı ve mahzen eşleşmeleri aktif",
  },
  {
    id: "sun",
    days: "Pazar",
    hours: "13:00 – 22:30",
    note: "Kesintisiz Pazar sofrası ve teras servisi",
  },
  {
    id: "mon",
    days: "Pazartesi",
    hours: "Kapalı",
    note: "Mutfak Ar-Ge ve yerel üretici tedarik günü",
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "baslangiclar",
    name: "Başlangıçlar",
    description: "Paylaşıma uygun sıcak başlangıçlar, artizan peynirler ve isli deniz ürünleri",
  },
  {
    id: "odun-atesi",
    name: "Odun Ateşi & Ana Yemekler",
    description: "Meşe közünde mühürlenmiş dinlendirilmiş etler ve olta balıkları",
  },
  {
    id: "makarna-risotto",
    name: "El Açması Makarna & Risotto",
    description: "Günlük taze açılan makarnalar, yabani mantarlar ve ağır ateş risottolar",
  },
  {
    id: "tatlilar",
    name: "Artizan Tatlılar",
    description: "Anadolu dokunuşlu modern pastacılık finalleri",
  },
  {
    id: "icecekler",
    name: "İmza İçecekler",
    description: "Mevsimsel botanik iksirler, soğuk demlemeler ve özel kavrum kahveler",
  },
];

export const MENU_DISHES: DishItem[] = [
  {
    id: "dish-burrata-fig",
    categoryId: "baslangiclar",
    name: "Köz Siyah İncir & Manda Burrata",
    shortDescription:
      "Trakya manda burrata, odun fırınında karamelize siyah incir, boz Antep fıstığı ve 12 yıllık balzamik.",
    description:
      "Her sabah Trakya'daki butik mandıramızdan gelen kremsi burrata peyniri; taş fırında hafifçe közlenmiş Aydın siyah inciri, kavrulmuş boz fıstık, yabani roka filizleri ve soğuk sıkım Ayvalık zeytinyağı ile sunulur.",
    ingredients: [
      "Manda Burrata",
      "Köz Siyah İncir",
      "Boz Antep Fıstığı",
      "Yabani Roka",
      "12 Yıllık Balzamik",
    ],
    allergens: ["Süt Ürünleri", "Antep Fıstığı"],
    price: 540,
    currency: "₺",
    prepTimeMinutes: 10,
    calories: 380,
    imageUrl:
      "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=1000&q=85",
    tags: ["popular", "vegetarian"],
    featuredOnHome: true,
    portions: [
      {
        id: "single",
        label: "Klasik Sunum (150g)",
        description: "Ekşi mayalı taş fırın ekmeği ile tek kişilik",
        price: 540,
      },
      {
        id: "sharing",
        label: "Masa Ortası Paylaşımlık (280g)",
        description: "2–3 kişilik büyük burrata ve sıcak biberiyeli focaccia ile",
        price: 860,
      },
    ],
  },
  {
    id: "dish-grilled-octopus",
    categoryId: "baslangiclar",
    name: "Meşe Közünde Ege Ahtapotu",
    shortDescription:
      "İsli humus yatağında mühürlenmiş ahtapot kolu, kapari çiçeği ve narenciye-rezene yağı.",
    description:
      "Ağır ateşte yumuşatılıp meşe közünde dışına çıtır bir kabuk kazandırılan Karaburun ahtapotu; odun isli nohut püresi, çıtır kapari tomurcukları ve rezene aromalı zeytinyağı ile servis edilir.",
    ingredients: [
      "Karaburun Ahtapotu",
      "İsli Nohut Püresi",
      "Kapari Çiçeği",
      "Rezene Yağı",
      "Kırmızı Soğan Turşusu",
    ],
    allergens: ["Deniz Ürünleri", "Susam (Tahin)"],
    price: 720,
    currency: "₺",
    prepTimeMinutes: 14,
    calories: 340,
    imageUrl:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1000&q=85",
    tags: ["chef", "popular"],
    chefRecommendationNote:
      "Meşe dumanının deniz iyoduyla kurduğu denge, akşam tadımımızın en sevilen açılışıdır.",
    portions: [
      {
        id: "starter",
        label: "Başlangıç Porsiyonu (160g)",
        description: "İsli humus ve kapari çiçeği emülsiyonu ile",
        price: 720,
      },
      {
        id: "double",
        label: "Paylaşımlık Çift Kol (290g)",
        description: "İki kişilik geniş sunum ve köz limon ile",
        price: 1180,
      },
    ],
  },
  {
    id: "dish-truffle-arancini",
    categoryId: "baslangiclar",
    name: "Yabani Mantar & Siyah Trüf Arancini",
    shortDescription:
      "Porçini mantarlı çıtır risotto topları, 24 aylık parmesan kreması ve taze siyah trüf.",
    description:
      "Kazdağları porçini mantarlarıyla pişirilmiş carnaroli pirinci; altın sarısı çıtır kabuk içinde akışkan peynir dolgusu, parmesan emülsiyonu ve masada rendelenen mevsim trüfü ile.",
    ingredients: [
      "Carnaroli Pirinci",
      "Porçini Mantarı",
      "Parmigiano Reggiano",
      "Taze Siyah Trüf",
      "Taze Kekik",
    ],
    allergens: ["Gluten", "Süt Ürünleri", "Yumurta"],
    price: 490,
    currency: "₺",
    prepTimeMinutes: 12,
    calories: 450,
    imageUrl:
      "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=1000&q=85",
    tags: ["new", "vegetarian"],
    portions: [
      {
        id: "3pcs",
        label: "3 Adet Sunum",
        description: "Sıcak parmesan kreması üzerinde 3 adet",
        price: 490,
      },
      {
        id: "5pcs",
        label: "5 Adet Paylaşımlık",
        description: "Masa ortası 5 adet ve ekstra siyah trüf rendesi",
        price: 760,
      },
    ],
  },
  {
    id: "dish-short-rib",
    categoryId: "odun-atesi",
    name: "14 Saat Ağır Ateş Dana Kaburga",
    shortDescription:
      "Kemikli dana kaburga, tütsülü köz patlıcan beğendi, nar özlü demi-glace ve çıtır pırasa.",
    description:
      "Conqueror mutfağının imza tabağı. 14 saat boyunca kendi iliği ve kök sebzelerle pişirilmiş dana kaburga; odun ateşinde közlenmiş patlıcan beğendi ve nar ekşisiyle dengelenmiş yoğun demi-glace sos ile sunulur.",
    ingredients: [
      "Ağır Ateş Dana Kaburga",
      "Köz Patlıcan Beğendi",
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
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85",
    tags: ["popular", "chef"],
    featuredOnHome: true,
    chefRecommendationNote:
      "Geleneksel hünkarbeğendi tekniğini Fransız ağır ateş demi-glace disipliniyle birleştirdiğimiz imza tabağımız.",
    portions: [
      {
        id: "std",
        label: "Standart Porsiyon (260g)",
        description: "Tütsülü beğendi ile tek kişilik ana yemek",
        price: 1280,
      },
      {
        id: "grand",
        label: "Kemikli Paylaşımlık Kaburga (520g)",
        description: "2 kişilik masada servis edilen bütün kaburga ve fırın kök sebzeler",
        price: 2350,
      },
    ],
  },
  {
    id: "dish-dry-aged-ribeye",
    categoryId: "odun-atesi",
    name: "35 Gün Dry-Aged Meşe Izgara Antrikot",
    shortDescription:
      "Özel tuz odasında 35 gün dinlendirilmiş antrikot, sarımsak konfi, bebek patates ve yabani otlu sos.",
    description:
      "Himalaya tuzu kaplı dolaplarımızda 35 gün kuru dinlendirilmiş yüksek mermer dokulu dana antrikot; meşe korunda mühürlenerek fırınlanmış sarımsak konfi ve taze otlu chimichurri ile servis edilir.",
    ingredients: [
      "35 Gün Dry-Aged Antrikot",
      "Bebek Patates",
      "Sarımsak Konfi",
      "Yabani Otlu Chimichurri",
      "Deniz Tuzu Yaprakları",
    ],
    allergens: [],
    price: 1540,
    currency: "₺",
    prepTimeMinutes: 24,
    calories: 860,
    imageUrl:
      "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=1000&q=85",
    tags: ["popular"],
    featuredOnHome: true,
    portions: [
      {
        id: "320g",
        label: "320g Klasik Kesim",
        description: "Orta-az veya orta pişirme önerisiyle",
        price: 1540,
      },
      {
        id: "480g",
        label: "480g Kemikli Côte de Bœuf",
        description: "Kalın kemikli kesim ve ızgara kuşkonmaz eşliğinde",
        price: 2190,
      },
    ],
  },
  {
    id: "dish-sea-bass",
    categoryId: "odun-atesi",
    name: "Safran Emülsiyonlu Olta Deniz Levreği",
    shortDescription:
      "Kıyı balıkçılarından günlük levrek fileto, karamelize rezene, deniz börülcesi ve İran safranı.",
    description:
      "Derisi çıtır kalacak şekilde tavada mühürlenmiş doğal olta levreği; sote Ege deniz börülcesi, karamelize rezene kalbi ve safran-limon beurre blanc sos ile sunulur.",
    ingredients: [
      "Olta Deniz Levreği",
      "Ege Deniz Börülcesi",
      "Köz Rezene",
      "Safranlı Limon Sosu",
      "Erken Hasat Zeytinyağı",
    ],
    allergens: ["Balık", "Süt Ürünleri"],
    price: 1190,
    currency: "₺",
    prepTimeMinutes: 18,
    calories: 530,
    imageUrl:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1000&q=85",
    tags: ["chef"],
    chefRecommendationNote:
      "Ege otlarının ferahlığını safranlı tereyağı emülsiyonunun kadifeli dokusuyla tamamlıyor.",
    portions: [
      {
        id: "fillet",
        label: "Tek Fileto (220g)",
        description: "Deniz börülcesi ve köz rezene yatağında",
        price: 1190,
      },
      {
        id: "whole",
        label: "Fırında Bütün Deniz Levreği (650g)",
        description: "2 kişilik masada kılçığı ayıklanarak servis edilir",
        price: 2240,
      },
    ],
  },
  {
    id: "dish-spicy-lamb-skewers",
    categoryId: "odun-atesi",
    name: "Zırh Kıyması & Urfa İsotlu Şef Kebap",
    shortDescription:
      "Zırhta çekilmiş Trakya kuzusu, tütsülü Urfa biberi, sumaklı mor soğan ve ekşi mayalı lavaş.",
    description:
      "Geleneksel zırh tekniğiyle hazırlanan kuzu eti, güneşte kurutulmuş Urfa isotu ile dinlendirilip meşe közünde pişirilir; köz arpacık soğan ve sıcak taş fırın lavaşıyla servis edilir.",
    ingredients: [
      "Zırh Trakya Kuzusu",
      "Urfa İsot Biberi",
      "Köz Arpacık Soğan",
      "Sumaklı Salata",
      "Ekşi Mayalı Lavaş",
    ],
    allergens: ["Gluten"],
    price: 980,
    currency: "₺",
    prepTimeMinutes: 18,
    calories: 720,
    imageUrl:
      "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=1000&q=85",
    tags: ["spicy", "popular"],
    portions: [
      {
        id: "1p",
        label: "Standart Porsiyon (200g)",
        description: "Köz garnitür ve sıcak lavaş ile",
        price: 980,
      },
      {
        id: "1.5p",
        label: "Şef Porsiyonu (300g)",
        description: "Ekstra şiş ve kaymaklı köz biber eşliğinde",
        price: 1360,
      },
    ],
  },
  {
    id: "dish-pappardelle-ragu",
    categoryId: "makarna-risotto",
    name: "El Açması Pappardelle & Kuzu Ragu",
    shortDescription:
      "Günlük taze yumurtalı pappardelle, 8 saat pişmiş tiftik kuzu ragu ve olgun pecorino.",
    description:
      "Mutfağımızda her sabah organik köy yumurtasıyla açılan geniş şerit pappardelle; biberiye ve kök sebzelerle ağır pişirilmiş kuzu ragu ile harmanlanır.",
    ingredients: [
      "Taze Pappardelle",
      "Ağır Ateş Kuzu Ragu",
      "San Marzano Domates",
      "Pecorino Romano",
      "Taze Fesleğen",
    ],
    allergens: ["Gluten", "Yumurta", "Süt Ürünleri"],
    price: 820,
    currency: "₺",
    prepTimeMinutes: 16,
    calories: 660,
    imageUrl:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1000&q=85",
    tags: ["popular"],
    portions: [
      {
        id: "starter-size",
        label: "Ara Sıcak Boy (140g)",
        description: "Ana yemek öncesi tadım porsiyonu",
        price: 640,
      },
      {
        id: "main-size",
        label: "Ana Yemek Boy (230g)",
        description: "Tam porsiyon taze makarna",
        price: 820,
      },
    ],
  },
  {
    id: "dish-asparagus-risotto",
    categoryId: "makarna-risotto",
    name: "Kuşkonmaz & Kestane Mantarlı Risotto",
    shortDescription:
      "Sebze suyunda bağlanmış carnaroli pirinci, ızgara kuşkonmaz uçları ve yabani mantarlar.",
    description:
      "Ağır ağır çektirilen sebze bulyonda kremsi kıvama getirilen İtalyan carnaroli pirinci; meşe ızgarasında mühürlenmiş taze kuşkonmaz, kestane mantarı ve limon kekik yağı ile.",
    ingredients: [
      "Carnaroli Pirinci",
      "Taze Kuşkonmaz",
      "Kestane & İstiridye Mantarı",
      "Limon Kekiği",
      "Soğuk Sıkım Zeytinyağı",
    ],
    allergens: [],
    price: 760,
    currency: "₺",
    prepTimeMinutes: 18,
    calories: 490,
    imageUrl:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1000&q=85",
    tags: ["vegetarian", "new"],
    portions: [
      {
        id: "vegan",
        label: "Bitkisel / Saf Zeytinyağlı",
        description: "Tamamen bitkisel bağlama tekniği ile",
        price: 760,
      },
      {
        id: "truffle-parmesan",
        label: "Parmesan & Siyah Trüf İlaveli",
        description: "24 aylık parmesan ve taze siyah trüf dilimleriyle",
        price: 940,
      },
    ],
  },
  {
    id: "dish-san-sebastian",
    categoryId: "tatlilar",
    name: "Boz Fıstık Pralinli San Sebastian",
    shortDescription:
      "Karamelize kabuklu akışkan cheesecake, masada dökülen ılık Gaziantep boz fıstık ganaşı ile.",
    description:
      "Yüksek ısıda kısa sürede fırınlanarak içi ipeksi ve akışkan bırakılan imza San Sebastian; taş değirmende çekilmiş erken hasat boz Antep fıstığı pralini ile servis edilir.",
    ingredients: [
      "Artizan Krem Peynir",
      "Boz Antep Fıstığı Pralini",
      "Madagaskar Çubuk Vanilyası",
      "Organik Yumurta",
    ],
    allergens: ["Süt Ürünleri", "Yumurta", "Antep Fıstığı"],
    price: 440,
    currency: "₺",
    prepTimeMinutes: 8,
    calories: 520,
    imageUrl:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=1000&q=85",
    tags: ["popular", "vegetarian"],
    featuredOnHome: true,
    portions: [
      {
        id: "slice",
        label: "Tek Kişilik Dilim",
        description: "Ilık boz fıstık pralin sos ile",
        price: 440,
      },
      {
        id: "with-gelato",
        label: "Yanık Sütlü Gelato Eşliğinde",
        description: "Ev yapımı yanık sütlü dondurma ve fıstık kıtırı ile",
        price: 540,
      },
    ],
  },
  {
    id: "dish-tahini-fondant",
    categoryId: "tatlilar",
    name: "Bozkır Tahinli Sıcak Çikolata Fondan",
    shortDescription:
      "%70 bitter çikolatalı ve çifte kavrulmuş tahinli sıcak sufle kek, susam krokan ve dondurma.",
    description:
      "Sipariş anında fırınlanan akışkan kalpli Belçika bitter çikolatalı fondan; Konya Bozkır'ın çifte kavrulmuş tahini, çıtır susam yaprağı ve Madagaskar vanilyalı gelato ile.",
    ingredients: [
      "%70 Belçika Bitter Çikolata",
      "Çifte Kavrulmuş Bozkır Tahini",
      "Susam Krokan",
      "Vanilyalı Gelato",
    ],
    allergens: ["Gluten", "Süt Ürünleri", "Yumurta", "Susam"],
    price: 460,
    currency: "₺",
    prepTimeMinutes: 14,
    calories: 560,
    imageUrl:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=85",
    tags: ["chef", "vegetarian"],
    portions: [
      {
        id: "single",
        label: "Tek Kişilik Sıcak Servis",
        description: "1 top vanilyalı gelato ile (14 dk taze fırınlanır)",
        price: 460,
      },
      {
        id: "sharing",
        label: "Çift Gelato & Tahin Karamel",
        description: "2 top gelato ve ekstra tahin karamel sos ile",
        price: 560,
      },
    ],
  },
  {
    id: "dish-hibiscus-elixir",
    categoryId: "icecekler",
    name: "Hibiskus & Bergamot Botanik İksiri",
    shortDescription:
      "12 saat soğuk demlenmiş hibiskus, Akdeniz bergamotu, taze misket limonu ve biberiye.",
    description:
      "Bar ekibimizin yemek eşleşmeleri için tasarladığı alkolsüz imza kokteyl. Soğuk demleme hibiskus çiçeği, bergamot kabuğu distilatı ve ince köpüklü doğal kaynak suyu ile.",
    ingredients: [
      "Soğuk Demleme Hibiskus",
      "Bergamot Özü",
      "Taze Misket Limonu",
      "Taze Biberiye",
    ],
    allergens: [],
    price: 260,
    currency: "₺",
    prepTimeMinutes: 4,
    calories: 85,
    imageUrl:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1000&q=85",
    tags: ["new", "popular"],
    portions: [
      {
        id: "glass",
        label: "Kristal Kadeh (300 ml)",
        description: "Tek kişilik imza sunum",
        price: 260,
      },
      {
        id: "carafe",
        label: "Masa Karafı (900 ml)",
        description: "3–4 kişilik paylaşımlık soğuk karaf",
        price: 680,
      },
    ],
  },
  {
    id: "dish-pistachio-affogato",
    categoryId: "icecekler",
    name: "Antep Fıstıklı Espresso Affogato",
    shortDescription:
      "Özel kavrum çift shot espresso, el yapımı vanilyalı gelato ve kavrulmuş boz fıstık.",
    description:
      "Etiyopya ve Kolombiya çekirdeklerinden çekilen sıcak double espresso, soğuk artizan vanilyalı gelatonun üzerinde buluşur; kavrulmuş fıstık parçalarıyla tamamlanır.",
    ingredients: [
      "Double Shot Espresso",
      "Artizan Vanilyalı Gelato",
      "Boz Antep Fıstığı Kıtırı",
    ],
    allergens: ["Süt Ürünleri", "Antep Fıstığı"],
    price: 240,
    currency: "₺",
    prepTimeMinutes: 4,
    calories: 210,
    imageUrl:
      "https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?auto=format&fit=crop&w=1000&q=85",
    tags: ["vegetarian"],
    portions: [
      {
        id: "classic",
        label: "Klasik Affogato",
        description: "1 top gelato ve sıcak double espresso",
        price: 240,
      },
      {
        id: "praline",
        label: "Fıstık Pralin Dolgulu Duble",
        description: "2 top gelato ve fincan içi fıstık pralini katmanı ile",
        price: 320,
      },
    ],
  },
];

export const CHEF_PROFILE: ChefProfile = {
  name: "Şef Kerem Soylu",
  role: "Kurucu Ortak & Baş Şef (Executive Chef)",
  portraitUrl:
    "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1000&q=85",
  quote:
    "İyi mutfak gösterişte değil; doğru mevsimde toplanmış bir ürünün ateşle kurduğu dürüst ilişkide gizlidir.",
  biography: [
    "İstanbul'da doğan Kerem Soylu, mutfak eğitimini Paris'te tamamladıktan sonra Paris'in 11. bölgesindeki çağdaş bistrolarda ve Londra Mayfair'deki odun ateşi odaklı fine-dining mutfaklarında 11 yıl boyunca görev aldı.",
    "2023 yılında İstanbul'a dönerek Karaköy'deki tarihi taş binada Conqueror'ı kuran Soylu; Anadolu'nun unutulmaya yüz tutmuş yerel tohumlarını, fermente soslarını ve açık ateş tekniklerini yalın bir modernlikle aynı sofrada buluşturuyor.",
  ],
  credentials: [
    "Paris & Londra Fine-Dining Mutfaklarında 11 Yıl Deneyim",
    "Anadolu Yerel Üretici Ağı (42 Butik Çiftlik & Balıkçı Kooperatifi)",
    "Mevsimsel Sıfır Atık & Açık Odun Ateşi Mutfak Disiplini",
  ],
};

export const ATMOSPHERE_PILLARS: AtmospherePillar[] = [
  {
    id: "hearth",
    title: "Açık Meşe Ateşi Mutfağı",
    subtitle: "Şefin Tezgahı • 12 Özel Koltuk",
    description:
      "Misafirlerimiz bakır davlumbazlı açık mutfağımızın etrafında ateşin ritmini, tabakların son dokunuşlarını ve şef ekibimizin uyumunu yakından izleyebilir.",
  },
  {
    id: "hall",
    title: "Tarihi Taş Kemerli Ana Salon",
    subtitle: "Yumuşak Akustik & Dingin Aydınlatma",
    description:
      "19. yüzyıl tuğla tonozları, doğal keten örtüler, el yapımı seramik tabaklar ve masalar arası geniş mesafe ile uzun sohbetlere alan açan zarif atmosfer.",
  },
  {
    id: "terrace",
    title: "Boğaz Esintili Üst Teras & Özel Oda",
    subtitle: "Tarihi Yarımada Silüeti • 16 Kişilik Özel Davet Odası",
    description:
      "Gün batımında Haliç ve Tarihi Yarımada ışıklarını gören terasımız ile iş yemekleri ve kutlamalar için ayrılmış mahrem tadım odamız.",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-1",
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85",
    alt: "Conqueror Istanbul tarihi taş kemerli ana yemek salonu",
    title: "Ana Yemek Salonu",
    caption: "Karaköy hanının yüksek tavanlı taş dokusu ve sıcak akşam aydınlatması.",
    category: "Mekan",
  },
  {
    id: "gal-2",
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=85",
    alt: "Şefin açık ateş mutfağı ve servis hazırlığı",
    title: "Açık Ateş Tezgahı",
    caption: "Meşe odunu ızgaramızda her akşam canlı hazırlanan imza tabaklar.",
    category: "Mutfak",
  },
  {
    id: "gal-3",
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=85",
    alt: "14 saat ağır ateş dana kaburga sunumu",
    title: "14 Saat Dana Kaburga",
    caption: "Köz patlıcan beğendi ve nar demi-glace ile el yapımı seramikte sunum.",
    category: "Gastronomi",
  },
  {
    id: "gal-4",
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=85",
    alt: "Özel davet masası ve kristal kadeh düzeni",
    title: "Özel Tadım Odası",
    caption: "16 misafire kadar özel akşam yemekleri için tasarlanmış mahzen odamız.",
    category: "Atmosfer",
  },
  {
    id: "gal-5",
    src: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1400&q=85",
    alt: "Dry-aged antrikot pişirme anı",
    title: "Odun Ateşi Disiplini",
    caption: "35 gün dinlendirilmiş kesimlerin meşe korunda mühürlenme anı.",
    category: "Mutfak",
  },
  {
    id: "gal-6",
    src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1400&q=85",
    alt: "Botanik imza içecek hazırlığı",
    title: "Botanik Bar & Eşleşmeler",
    caption: "Mevsim meyveleri ve Anadolu otlarıyla hazırlanan soğuk demleme iksirler.",
    category: "Bar",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    guestName: "Selin Karahan",
    guestTitle: "Gastronomi Yazarı • İstanbul",
    visitContext: "Akşam Tadım Menüsü",
    quote:
      "Karaköy'de uzun zamandır bu kadar dengeli, gürültüsüz ve ne yaptığını bilen bir mutfak görmemiştim. 14 saat pişmiş dana kaburga ve altındaki isli beğendi tek kelimeyle kusursuz.",
  },
  {
    id: "test-2",
    guestName: "Emre & Zeynep Yalçın",
    guestTitle: "Mimar • Nişantaşı",
    visitContext: "Yıldönümü Akşam Yemeği",
    quote:
      "Mekanın aydınlatmasından masalar arası ferahlığa, servis ekibinin her tabağın hikayesini zarafetle anlatmasına kadar Londra'daki favori restoranlarımızı aratmayan bir deneyim.",
  },
  {
    id: "test-3",
    guestName: "Murat Erdem",
    guestTitle: "Yönetici Ortak • Levent",
    visitContext: "Özel İş Yemeği",
    quote:
      "Yurt dışından gelen misafirlerimizi ağırladık. Köz ahtapot ve boz fıstıklı San Sebastian herkesi büyüledi. Türk mutfağının modern yüzünü göstermek için ilk adresimiz oldu.",
  },
];

export const RESERVATION_TIME_SLOTS = [
  { value: "12:30", label: "12:30 • Öğle Servisi" },
  { value: "13:30", label: "13:30 • Öğle Servisi" },
  { value: "14:30", label: "14:30 • Geç Öğle" },
  { value: "18:30", label: "18:30 • Erken Akşam" },
  { value: "19:30", label: "19:30 • Akşam Servisi" },
  { value: "20:00", label: "20:00 • Akşam Servisi (Yoğun)" },
  { value: "20:30", label: "20:30 • Akşam Servisi (Yoğun)" },
  { value: "21:30", label: "21:30 • Geç Akşam" },
  { value: "22:15", label: "22:15 • Son Mutfak Servisi" },
];

export const GUEST_COUNT_OPTIONS = [
  { value: "1", label: "1 Misafir" },
  { value: "2", label: "2 Misafir" },
  { value: "3", label: "3 Misafir" },
  { value: "4", label: "4 Misafir" },
  { value: "5", label: "5 Misafir" },
  { value: "6", label: "6 Misafir" },
  { value: "8", label: "7–8 Misafir (Geniş Masa)" },
  { value: "10", label: "9–12 Misafir (Özel Tadım Odası)" },
];

export const SEATING_AREA_OPTIONS = [
  {
    id: "main-hall",
    label: "Tarihi Taş Kemerli Ana Salon",
    description: "Yumuşak akustik ve geniş aralıklı klasik akşam yemeği düzeni",
  },
  {
    id: "chefs-counter",
    label: "Şefin Açık Ateş Tezgahı",
    description: "Odun ateşi mutfağını doğrudan izleyen özel yüksek koltuklar",
  },
  {
    id: "terrace",
    label: "Tarihi Yarımada Terası",
    description: "Hava koşullarına uygun ısıtmalı ve esintili açık/yarı açık alan",
  },
];

export const CONTACT_TOPICS = [
  { value: "private-event", label: "Özel Davet & Grup Rezervasyonu (12+ Kişi)" },
  { value: "dietary", label: "Menü & Alerjen Danışmanlığı" },
  { value: "press", label: "Basın, Medya & İş Birliği" },
  { value: "feedback", label: "Misafir Deneyimi & Geri Bildirim" },
  { value: "careers", label: "Mutfak ve Servis Ekibi Kariyer" },
];
