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

export interface TastingCourse {
  courseNumber: string;
  title: string;
  provenance: string;
  pairing: string;
}

export const RESTAURANT_BRAND: RestaurantBrand = {
  name: "Conqueror",
  shortName: "CONQUEROR",
  slogan: "Meşe Korunda Mevsimsel Anadolu Mutfağı",
  heroSubheadline:
    "Boğazkesen Caddesi'ndeki 1890 yapımı taş handa; Çanakkale akmeşe ateşi, küçük ölçekli üreticilerin mevsim mahsulleri ve yalın pişirme teknikleriyle kurgulanan akşam sofrası.",
  heroImageUrl:
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1600&q=85",
  introHeadline: "Coğrafyaya Sadık Malzeme, Sabırlı Ateş",
  introParagraphs: [
    "Conqueror, Karaköy'ün liman geçmişini taşıyan yüksek tonozlu bir taş yapıda, gösterişten uzak ve malzemenin kendi sesini koruyan bir mutfak anlayışıyla çalışır.",
    "Menümüz sabit bir reçete defteri değil; Ege balıkçılarının sabah ağlarına, Trakya meralarına, Ayvalık zeytinliklerine ve Kazdağları'nın yabani mantar takvimine göre haftalık değişen canlı bir kayıttır.",
  ],
  address: "Kemankeş Karamustafapaşa Mah. Boğazkesen Cad. No: 42, Karaköy, İstanbul",
  district: "Boğazkesen No. 42 • Karaköy",
  phone: "+90 (212) 244 14 53",
  email: "masa@conqueroristanbul.com",
  coordinatesLabel: "41°01'32\"K 28°58'42\"D — Tophane ve Karaköy İskelesi arası",
  googleMapsUrl: "https://maps.google.com/?q=41.0256,28.9784",
  dressCode: "Zarif Günlük (Smart Casual)",
  valetInfo: "Akşam servisinde Boğazkesen kapısında vale hizmeti sunulmaktadır.",
};

export const TASTING_MENU_META = {
  seasonTitle: "Kış Hasadı Tadım Menüsü",
  availabilityNote: "Her akşam 18:30 – 21:30 arası tüm masa katılımıyla sunulur",
  pricePerGuest: 3450,
  pairingPrice: 1650,
  currency: "₺",
};

export const TASTING_COURSES: TastingCourse[] = [
  {
    courseNumber: "I",
    title: "Köz Siyah İncir & Trakya Manda Burrata",
    provenance: "Aydın inciri, erken hasat Ayvalık zeytinyağı, kavrulmuş boz fıstık",
    pairing: "Eşleşme: Bergamot & soğuk demleme beyaz çay",
  },
  {
    courseNumber: "II",
    title: "Karaburun Ahtapotu & Tütsülü Nohut",
    provenance: "Meşe közünde mühürlenmiş kol, kapari tomurcuğu, rezene yağı",
    pairing: "Eşleşme: Urla Narince, tortusunda dinlenmiş",
  },
  {
    courseNumber: "III",
    title: "Kazdağları Porçini & El Açması Pappardelle",
    provenance: "Organik yumurtalı hamur, 24 aylık olgun peynir, dağ kekiği",
    pairing: "Eşleşme: Fermente kızılcık & biberiye şerbeti",
  },
  {
    courseNumber: "IV",
    title: "14 Saat Ağır Ateş Dana Kaburga",
    provenance: "İsli kemer patlıcanı beğendi, nar ekşili kemik suyu çektirmesi",
    pairing: "Eşleşme: Elazığ Öküzgözü – Boğazkere kupajı",
  },
  {
    courseNumber: "V",
    title: "Bozkır Tahini & Yanık Süt",
    provenance: "Taş değirmen tahinli sıcak bitter fondan, yanık sütlü dondurma",
    pairing: "Eşleşme: Çifte kavrulmuş Etiyopya espresso",
  },
];

export const OPENING_HOURS: OpeningScheduleRow[] = [
  {
    id: "tue-thu",
    days: "Salı – Perşembe",
    hours: "12:00 – 15:30 / 18:30 – 23:30",
    note: "Öğle à la carte ve akşam servisi",
  },
  {
    id: "fri-sat",
    days: "Cuma – Cumartesi",
    hours: "12:00 – 16:00 / 18:30 – 00:30",
    note: "Açık ateş tezgahı ve tadım menüsü",
  },
  {
    id: "sun",
    days: "Pazar",
    hours: "13:00 – 22:30",
    note: "Kesintisiz Pazar sofrası",
  },
  {
    id: "mon",
    days: "Pazartesi",
    hours: "Kapalı",
    note: "Tedarik ve mutfak hazırlık günü",
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "baslangiclar",
    name: "Başlangıçlar",
    description: "Soğuk sıkım zeytinyağlılar, artizan mandıra peynirleri ve sıcak paylaşımlıklar",
  },
  {
    id: "odun-atesi",
    name: "Odun Ateşi & Ana Tabaklar",
    description: "Akmeşe korunda pişen kuru dinlendirilmiş etler ve kıyı balıkları",
  },
  {
    id: "makarna-risotto",
    name: "Hamur & Tahıl",
    description: "Sabah açılan yumurtalı makarnalar ve ağır ateşte bağlanan risottolar",
  },
  {
    id: "tatlilar",
    name: "Tatlılar",
    description: "Boz fıstık, taş değirmen tahini ve mevsim meyveleriyle hazırlanan finaller",
  },
  {
    id: "icecekler",
    name: "İçecek Seçkisi",
    description: "Ev yapımı botanik demlemeler, doğal fermantasyonlar ve kahveler",
  },
];

export const MENU_DISHES: DishItem[] = [
  {
    id: "dish-burrata-fig",
    categoryId: "baslangiclar",
    name: "Köz Siyah İncir & Manda Burrata",
    shortDescription:
      "Trakya manda burrata, taş fırında karamelize siyah incir, boz Antep fıstığı, yıllandırılmış balzamik.",
    description:
      "Her sabah Kırklareli mandırasından ulaşan taze manda burrata; odun fırınında kabuğu hafifçe yakılmış Aydın siyah inciri, kavrulmuş boz fıstık içi ve erken hasat Ayvalık zeytinyağı ile servis edilir.",
    ingredients: [
      "Manda Burrata",
      "Aydın Siyah İnciri",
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
      "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=1100&q=85",
    tags: ["popular", "vegetarian"],
    featuredOnHome: true,
    portions: [
      {
        id: "single",
        label: "Tek Kişilik Sunum (150g)",
        description: "Ekşi mayalı kızarmış taş fırın ekmeği ile",
        price: 540,
      },
      {
        id: "sharing",
        label: "Paylaşımlık Tabak (280g)",
        description: "İki-üç kişilik burrata ve sıcak biberiyeli focaccia ile",
        price: 860,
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
      "Kendi suyunda ağır ateşte piştikten sonra meşe korunda dışına ince bir kabuk kazandırılan Ege ahtapotu; odun dumanıyla tütsülenmiş humus ve çıtır kapari tomurcuklarıyla sunulur.",
    ingredients: [
      "Karaburun Ahtapotu",
      "İsli Nohut Püresi",
      "Kapari Çiçeği",
      "Rezene Yağı",
      "Arpacık Soğan Turşusu",
    ],
    allergens: ["Deniz Ürünleri", "Susam"],
    price: 720,
    currency: "₺",
    prepTimeMinutes: 14,
    calories: 340,
    imageUrl:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1100&q=85",
    tags: ["chef", "popular"],
    featuredOnHome: true,
    chefRecommendationNote:
      "Meşe dumanı ile deniz iyodunun dengesini en yalın haliyle gösteren sıcak başlangıcımız.",
    portions: [
      {
        id: "starter",
        label: "Başlangıç Porsiyonu (160g)",
        description: "İsli nohut püresi yatağında tek kol",
        price: 720,
      },
      {
        id: "double",
        label: "Masa Ortası Çift Kol (290g)",
        description: "Paylaşıma uygun geniş sunum ve köz limon",
        price: 1180,
      },
    ],
  },
  {
    id: "dish-truffle-arancini",
    categoryId: "baslangiclar",
    name: "Porçini Mantarlı & Trüflü Arancini",
    shortDescription:
      "Kazdağları porçini mantarlı çıtır risotto topları, olgun parmesan emülsiyonu.",
    description:
      "Yabani mantar bulyonunda pişirilmiş carnaroli pirinci; ince galeta kabuğu altında erimiş peynir dolgusu ve 24 ay dinlendirilmiş parmesan kremasıyla sıcak servis edilir.",
    ingredients: [
      "Carnaroli Pirinci",
      "Kazdağları Porçini Mantarı",
      "Parmigiano Reggiano",
      "Siyah Trüf",
      "Dağ Kekiği",
    ],
    allergens: ["Gluten", "Süt Ürünleri", "Yumurta"],
    price: 490,
    currency: "₺",
    prepTimeMinutes: 12,
    calories: 450,
    imageUrl:
      "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=1100&q=85",
    tags: ["vegetarian"],
    portions: [
      {
        id: "3pcs",
        label: "3 Adet",
        description: "Sıcak parmesan emülsiyonu üzerinde",
        price: 490,
      },
      {
        id: "5pcs",
        label: "5 Adet (Paylaşımlık)",
        description: "Masa ortası sunum ve taze trüf rendesi",
        price: 760,
      },
    ],
  },
  {
    id: "dish-short-rib",
    categoryId: "odun-atesi",
    name: "14 Saat Ağır Ateş Dana Kaburga",
    shortDescription:
      "Kemikli dana kaburga, köz kemer patlıcanı beğendi, nar ekşili kemik suyu çektirmesi.",
    description:
      "Düşük ısıda 14 saat boyunca kök sebzeler ve kendi iliğiyle pişen dana kaburga; meşe ateşinde közlenmiş patlıcan beğendi ve nar ekşisiyle dengelenmiş yoğun sos ile servis edilir.",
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
    featuredOnHome: true,
    chefRecommendationNote:
      "Klasik beğendi dokusunu ağır ateşte çektirilmiş nar ekşili kemik suyuyla birleştiren evin temel tabağı.",
    portions: [
      {
        id: "std",
        label: "Standart Porsiyon (260g)",
        description: "İsli beğendi ile tek kişilik servis",
        price: 1280,
      },
      {
        id: "grand",
        label: "Bütün Kemikli Kaburga (520g)",
        description: "İki kişilik masada kesim ve fırın kök sebzeler",
        price: 2350,
      },
    ],
  },
  {
    id: "dish-dry-aged-ribeye",
    categoryId: "odun-atesi",
    name: "35 Gün Dinlendirilmiş Meşe Izgara Antrikot",
    shortDescription:
      "Tuz odasında 35 gün kuru dinlendirilmiş antrikot, sarımsak konfi, bebek patates.",
    description:
      "Özel nem ve sıcaklık kontrollü tuz odamızda 35 gün dinlendirilen Trakya antrikotu; akmeşe korunda mühürlenerek fırın sarımsak konfi ve yabani ot sosuyla sunulur.",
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
    tags: ["popular"],
    portions: [
      {
        id: "320g",
        label: "320g Kemiksiz Kesim",
        description: "Orta-az pişirme önerisiyle",
        price: 1540,
      },
      {
        id: "480g",
        label: "480g Kemikli Côte de Bœuf",
        description: "Kalın kemikli kesim ve köz kuşkonmaz ile",
        price: 2190,
      },
    ],
  },
  {
    id: "dish-sea-bass",
    categoryId: "odun-atesi",
    name: "Safran Emülsiyonlu Olta Deniz Levreği",
    shortDescription:
      "Günlük olta levreği, karamelize rezene kalbi, Ege deniz börülcesi ve safranlı sos.",
    description:
      "Derisi çıtır kalacak biçimde mühürlenmiş doğal olta levreği; ılık deniz börülcesi, fırın rezene ve safranlı limon-tereyağı emülsiyonu eşliğinde sunulur.",
    ingredients: [
      "Olta Deniz Levreği",
      "Deniz Börülcesi",
      "Köz Rezene",
      "Safranlı Tereyağı Emülsiyonu",
      "Sızma Zeytinyağı",
    ],
    allergens: ["Balık", "Süt Ürünleri"],
    price: 1190,
    currency: "₺",
    prepTimeMinutes: 18,
    calories: 530,
    imageUrl:
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1100&q=85",
    tags: ["chef"],
    portions: [
      {
        id: "fillet",
        label: "Fileto Sunum (220g)",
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
    id: "dish-spicy-lamb-skewers",
    categoryId: "odun-atesi",
    name: "Zırh Kuzusu & Urfa İsotlu Şiş",
    shortDescription:
      "Zırhta çekilmiş Trakya kuzusu, güneşte kurutulmuş Urfa isotu, köz arpacık soğan, ekşi mayalı lavaş.",
    description:
      "Sinirleri ayıklanıp elde zırhlanan kuzu eti, yalnızca tuz ve Urfa isotuyla dinlendirilip meşe ateşinde pişirilir; sumaklı soğan ve taş fırın lavaşıyla servis edilir.",
    ingredients: [
      "Zırh Trakya Kuzusu",
      "Urfa İsot Biberi",
      "Köz Arpacık Soğan",
      "Sumaklı Mor Soğan",
      "Ekşi Mayalı Lavaş",
    ],
    allergens: ["Gluten"],
    price: 980,
    currency: "₺",
    prepTimeMinutes: 18,
    calories: 720,
    imageUrl:
      "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=1100&q=85",
    tags: ["spicy"],
    portions: [
      {
        id: "1p",
        label: "Standart Porsiyon (200g)",
        description: "Köz arpacık soğan ve lavaş ile",
        price: 980,
      },
      {
        id: "1.5p",
        label: "Duble Şiş (300g)",
        description: "Üç şiş sunum ve köz biber ile",
        price: 1360,
      },
    ],
  },
  {
    id: "dish-pappardelle-ragu",
    categoryId: "makarna-risotto",
    name: "El Açması Pappardelle & Kuzu Ragu",
    shortDescription:
      "Organik yumurtalı taze pappardelle, 8 saat pişmiş tiftik kuzu ragu, olgun pecorino.",
    description:
      "Her sabah mutfağımızda açılan geniş şerit pappardelle; kök sebzeler ve biberiye ile sekiz saat boyunca ağır ateşte pişen kuzu ragu ile bağlanır.",
    ingredients: [
      "El Açması Pappardelle",
      "Tiftik Kuzu Ragu",
      "Tarla Domatesi",
      "Pecorino",
      "Taze Fesleğen",
    ],
    allergens: ["Gluten", "Yumurta", "Süt Ürünleri"],
    price: 820,
    currency: "₺",
    prepTimeMinutes: 16,
    calories: 660,
    imageUrl:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=1100&q=85",
    tags: ["popular"],
    portions: [
      {
        id: "starter-size",
        label: "Ara Sıcak Porsiyonu (140g)",
        description: "Ana yemek öncesi tadım boyutu",
        price: 640,
      },
      {
        id: "main-size",
        label: "Ana Yemek Porsiyonu (230g)",
        description: "Tam porsiyon servis",
        price: 820,
      },
    ],
  },
  {
    id: "dish-asparagus-risotto",
    categoryId: "makarna-risotto",
    name: "Kuşkonmaz & Kestane Mantarlı Risotto",
    shortDescription:
      "Sebze suyunda bağlanmış carnaroli pirinci, köz kuşkonmaz uçları, limon kekiği.",
    description:
      "Kavrulmuş sebze bulyonunda yavaşça pişirilen carnaroli pirinci; meşe ızgarasında iz almış taze kuşkonmaz, kestane mantarı ve soğuk sıkım zeytinyağı ile.",
    ingredients: [
      "Carnaroli Pirinci",
      "Yeşil Kuşkonmaz",
      "Kestane Mantarı",
      "Limon Kekiği",
      "Erken Hasat Zeytinyağı",
    ],
    allergens: [],
    price: 760,
    currency: "₺",
    prepTimeMinutes: 18,
    calories: 490,
    imageUrl:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=1100&q=85",
    tags: ["vegetarian", "new"],
    portions: [
      {
        id: "vegan",
        label: "Saf Zeytinyağlı (Bitkisel)",
        description: "Süt ürünü kullanılmadan bağlanan klasik tabak",
        price: 760,
      },
      {
        id: "truffle-parmesan",
        label: "Olgun Parmesan & Siyah Trüf İlaveli",
        description: "24 aylık parmesan ve taze siyah trüf dilimleri ile",
        price: 940,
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
      "Yüksek ısıda kısa sürede fırınlanarak merkezi kremsi bırakılan cheesecake; yanında katkısız çekilmiş ılık boz Antep fıstığı pralini ile sunulur.",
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
    tags: ["popular", "vegetarian"],
    portions: [
      {
        id: "slice",
        label: "Klasik Dilim",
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
      "%70 bitter çikolata ve çifte kavrulmuş tahinli sıcak kek, susam kıtırı, yanık sütlü dondurma.",
    description:
      "Sipariş üzerine 14 dakikada taze fırınlanan akışkan kalpli bitter çikolata ve Konya Bozkır tahini fondanı; kavrulmuş susam yaprağı ve dondurma ile.",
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
    name: "Soğuk Demleme Hibiskus & Bergamot",
    shortDescription:
      "12 saat demlenmiş hibiskus yaprağı, Akdeniz bergamot kabuğu, misket limonu, biberiye.",
    description:
      "Yemek eşleşmeleri için şeker ilavesiz kurgulanan botanik demleme; bergamot yağı aroması ve ince kabarcıklı doğal kaynak suyu ile dengelenir.",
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
    tags: ["new"],
    portions: [
      {
        id: "glass",
        label: "Kadeh (300 ml)",
        description: "Tek kişilik servis",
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
      "Taze kavrulmuş tek kökenli Etiyopya çekirdeklerinden çekilen sıcak espresso, ev yapımı vanilyalı gelato ve kavrulmuş boz fıstık parçalarıyla sunulur.",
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
    tags: ["vegetarian"],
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
];

export const CHEF_PROFILE: ChefProfile = {
  name: "Kerem Soylu",
  role: "Kurucu Ortak & Baş Şef",
  portraitUrl:
    "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1100&q=85",
  quote:
    "İyi mutfak gürültü yapmaz; doğru mevsimde hasat edilmiş bir malzemenin ateşle kurduğu sakin ilişkiden doğar.",
  biography: [
    "İstanbul doğumlu Kerem Soylu, Paris'in 11. bölgesindeki mevsim odaklı bistrolarda ve Londra Mayfair'deki açık ateş mutfaklarında on bir yıl çalıştıktan sonra 2023 sonbaharında Karaköy'e döndü.",
    "Boğazkesen'deki bu tarihi taş handa kurduğu mutfakta; küçük ölçekli yerel çiftçiler, geleneksel mandıralar ve kıyı balıkçılarıyla doğrudan çalışarak Anadolu malzeme belleğini çağdaş tekniklerle kayda geçiriyor.",
  ],
  credentials: [
    "Paris & Londra Mutfakları — 2012–2023",
    "Doğrudan Tedarik — 42 Yerel Çiftlik, Mandıra ve Kıyı Kooperatifi",
    "Mutfak Disiplini — Açık Akmeşe Izgarası & Doğal Fermantasyon Kileri",
  ],
};

export const ATMOSPHERE_PILLARS: AtmospherePillar[] = [
  {
    id: "hearth",
    title: "Açık Ateş Tezgahı",
    subtitle: "12 Koltuk • Mutfak Karşısı",
    description:
      "Bakır davlumbazlı akmeşe ızgarasının hemen karşısında konumlanan yüksek ceviz tezgah; ateşin ritmini ve tabakların son dokunuşlarını doğrudan izlemek isteyen misafirler için ayrılmıştır.",
  },
  {
    id: "hall",
    title: "Tuğla Tonozlu Ana Salon",
    subtitle: "1890 Yapımı Taş Kemerler",
    description:
      "Orijinal Horasan harçlı duvarlar, doğal keten örtüler, el tornası seramikler ve ses yutucu akustik düzenlemeyle uzun akşam yemeklerine dingin bir zemin sunar.",
  },
  {
    id: "terrace",
    title: "Mahzen Tadım Odası",
    subtitle: "8–16 Misafir • Özel Sofralar",
    description:
      "Alt kattaki taş kemerli eski şarap mahzeni; tek bir masa etrafında özel kutlamalar, tadım davetleri ve kapalı grup yemekleri için bağımsız servis ekibiyle hizmet verir.",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "gal-1",
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85",
    alt: "Conqueror taş kemerli ana yemek salonu ve akşam aydınlatması",
    title: "Ana Yemek Salonu",
    caption: "1890 yapımı taş tonozlar altında masalar arası geniş mesafeli akşam düzeni.",
    category: "Mekan",
  },
  {
    id: "gal-2",
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=85",
    alt: "Açık meşe ateşi mutfağı ve servis pası",
    title: "Açık Ateş ve Servis Pası",
    caption: "Akşam servisi boyunca canlı çalışan akmeşe ızgarası ve tabaklama tezgahı.",
    category: "Mutfak",
  },
  {
    id: "gal-3",
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=85",
    alt: "14 saat ağır ateş dana kaburga ve köz patlıcan beğendi",
    title: "14 Saat Dana Kaburga",
    caption: "İsli kemer patlıcanı beğendi üzerinde ağır ateş kaburga.",
    category: "Tabaklar",
  },
  {
    id: "gal-4",
    src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=85",
    alt: "Mahzen özel tadım odası sofra kurgusu",
    title: "Mahzen Özel Oda",
    caption: "On altı misafire kadar tek masa etrafında kurgulanan özel davet salonu.",
    category: "Mekan",
  },
  {
    id: "gal-5",
    src: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1400&q=85",
    alt: "Meşe korunda dinlendirilmiş antrikot mühürleme anı",
    title: "Akmeşe Koru",
    caption: "35 gün tuz odasında dinlendirilmiş antrikotun yüksek ısıda mühürlenmesi.",
    category: "Mutfak",
  },
  {
    id: "gal-6",
    src: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1400&q=85",
    alt: "Soğuk demleme botanik eşleşme sunumu",
    title: "Botanik Eşleşmeler",
    caption: "Mevsim otları ve narenciye kabuklarıyla hazırlanan soğuk demlemeler.",
    category: "Tabaklar",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    guestName: "Selin Karahan",
    guestTitle: "Gastronomi Yazarı",
    visitContext: "Kış Tadım Menüsü",
    quote:
      "Karaköy'de uzun süredir bu kadar sakin ve kendinden emin bir mutfak görmemiştim. İddiasını dekorla değil, on dört saat pişmiş kaburganın altındaki isli beğendinin dengesiyle ortaya koyuyor.",
  },
  {
    id: "test-2",
    guestName: "Emre Yalçın",
    guestTitle: "Mimar",
    visitContext: "Akşam Servisi",
    quote:
      "Taş tonozların akustiği öyle iyi korunmuş ki salon doluyken bile masanızdaki sohbeti sesinizi yükseltmeden sürdürebiliyorsunuz. Açık ateş tezgahını izlemek başlı başına bir ritüel.",
  },
  {
    id: "test-3",
    guestName: "Defne Sönmez",
    guestTitle: "Şarap & Eşleşme Danışmanı",
    visitContext: "Mahzen Tadım Odası",
    quote:
      "Karaburun ahtapotundaki hafif meşe isi ile yerli üzüm seçkilerinin uyumu çok iyi çalışılmış. Malzemenin nereden geldiğini bilen, abartısız bir İstanbul sofrası.",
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
    description: "Meşe ızgarasını ve servis pasını doğrudan gören ceviz tezgah",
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
