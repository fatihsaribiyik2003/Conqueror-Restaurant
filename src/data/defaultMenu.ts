import { MenuCategory, MenuItem, RestaurantInfo } from "@/types/menu";

export const DEFAULT_RESTAURANT_INFO: RestaurantInfo = {
  name: "Conqueror Restaurant",
  tagline: "Odun Ateşi, Yerel Lezzetler ve Modern Mutfak",
  openingHours: "11:30 – 00:30",
  serviceNote:
    "Tüm fiyatlarımıza KDV dahildir. Alerjen hassasiyetlerinizi sipariş öncesinde servis ekibimize iletebilirsiniz.",
};

export const DEFAULT_CATEGORIES: MenuCategory[] = [
  {
    id: "baslangiclar",
    slug: "baslangiclar",
    name: "Başlangıçlar",
    description: "Paylaşımlık sıcak başlangıçlar, artizan peynirler ve taze mezeler",
    order: 1,
  },
  {
    id: "ana-yemekler",
    slug: "ana-yemekler",
    name: "Ana Yemekler",
    description: "Odun ateşinde dinlendirilmiş etler, taş fırın lezzetleri ve el açması makarnalar",
    order: 2,
  },
  {
    id: "tatlilar",
    slug: "tatlilar",
    name: "Tatlılar",
    description: "Günlük taze hazırlanan imza tatlılar ve artizan dokunuşlar",
    order: 3,
  },
  {
    id: "icecekler",
    slug: "icecekler",
    name: "İçecekler",
    description: "Ev yapımı botanik içecekler, taze demlemeler ve özel kahveler",
    order: 4,
  },
];

export const DEFAULT_MENU_ITEMS: MenuItem[] = [
  {
    id: "item-burrata-incir",
    categoryId: "baslangiclar",
    name: "Köz İncirli Artizan Burrata",
    shortDescription:
      "Taze manda burrata, karamelize siyah incir, kavrulmuş Antep fıstığı ve yıllandırılmış balzamik.",
    description:
      "Günlük gelen taze manda burrata peyniri; odun fırınında hafifçe karamelize edilmiş siyah incir, boz Antep fıstığı içi, körpe roka yaprakları ve 12 yıllık balzamik sos ile servis edilir.",
    ingredients: [
      "Manda Burrata",
      "Köz Siyah İncir",
      "Boz Antep Fıstığı",
      "Körpe Roka",
      " Soğuk Sıkım Zeytinyağı",
    ],
    price: 420,
    currency: "₺",
    imageUrl:
      "https://images.unsplash.com/photo-1608897013039-887f21d8c804?auto=format&fit=crop&w=900&q=80",
    prepTimeMinutes: 10,
    calories: 390,
    tags: ["popular", "vegetarian"],
    allergens: ["Süt Ürünleri", "Antep Fıstığı"],
    portions: [
      {
        id: "std",
        label: "Tek Kişilik Sunum (150g)",
        description: "1 adet burrata topu ve ekşi mayalı kızarmış ekmek ile",
        price: 420,
      },
      {
        id: "share",
        label: "Paylaşımlık Sunum (280g)",
        description: "2-3 kişilik büyük burrata tabağı ve taş fırın focaccia ile",
        price: 690,
      },
    ],
    available: true,
    order: 1,
  },
  {
    id: "item-truf-arancini",
    categoryId: "baslangiclar",
    name: "Siyah Trüflü Mantar Arancini",
    shortDescription:
      "Porçini mantarlı çıtır risotto topları, parmesan kreması ve taze siyah trüf.",
    description:
      "Yabani porçini mantarlarıyla ağır ateşte pişirilmiş risotto topları; dışı altın rengi çıtır kaplama, ortasında erimiş mozzarella ve altında 24 ay dinlendirilmiş parmesan kremasıyla sunulur.",
    ingredients: [
      "Arborio Pirinci",
      "Porçini Mantarı",
      "Parmigiano Reggiano",
      "Siyah Trüf Yağı",
      "Taze Kekik",
    ],
    price: 380,
    currency: "₺",
    imageUrl:
      "https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&w=900&q=80",
    prepTimeMinutes: 12,
    calories: 440,
    tags: ["new", "vegetarian"],
    allergens: ["Gluten", "Süt Ürünleri", "Yumurta"],
    portions: [
      {
        id: "3pcs",
        label: "3 Adet (Standart)",
        description: "Trüflü parmesan kreması yatağında 3 adet sıcak arancini",
        price: 380,
      },
      {
        id: "5pcs",
        label: "5 Adet (Masa Ortası)",
        description: "Paylaşıma uygun 5 adet arancini ve ekstra trüf sos",
        price: 570,
      },
    ],
    available: true,
    order: 2,
  },
  {
    id: "item-acili-karides",
    categoryId: "baslangiclar",
    name: "Taş Fırında Acılı Tereyağlı Karides",
    shortDescription:
      "Güveçte sarımsaklı köy tereyağı, kurutulmuş Arnavut biberi ve taze kişnişli çimçim karides.",
    description:
      "Odun ateşli taş fırında fokurdayan bakır sahanda Ege karidesleri; kavrulmuş sarımsak dilimleri, pul Arnavut biberi, limon kabuğu rendesi ve ekşi mayalı bandırmalık ekmek ile.",
    ingredients: [
      "Ege Karidesi",
      "Yayık Tereyağı",
      "Arnavut Biberi",
      "Konfi Sarımsak",
      "Ekşi Mayalı Ekmek",
    ],
    price: 540,
    currency: "₺",
    imageUrl:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80",
    prepTimeMinutes: 14,
    calories: 460,
    tags: ["spicy", "popular"],
    allergens: ["Kabuklu Deniz Ürünleri", "Süt Ürünleri", "Gluten"],
    portions: [
      {
        id: "std",
        label: "Standart Güveç (180g)",
        description: "Başlangıç boy sıcak tereyağlı karides güveç",
        price: 540,
      },
      {
        id: "large",
        label: "Büyük Güveç (300g)",
        description: "2 kişilik bol karidesli paylaşımlık sahan",
        price: 820,
      },
    ],
    available: true,
    order: 3,
  },
  {
    id: "item-dana-kaburga",
    categoryId: "ana-yemekler",
    name: "14 Saat Ağır Ateş Dana Kaburga",
    shortDescription:
      "Kemiksiz tiftik dana kaburga, köz patlıcan beğendi ve nar ekşili demi-glace sos.",
    description:
      "Düşük ısıda 14 saat boyunca kendi suyunda ağır ağır pişirilmiş dana kaburga; isli köz patlıcan beğendi yatağında, nar özlü demi-glace sos ve çıtır pırasa eşliğinde servis edilir.",
    ingredients: [
      "Ağır Ateş Dana Kaburga",
      "Köz Patlıcan Beğendi",
      "Nar Demi-Glace Sos",
      "Çıtır Pırasa",
      "Taze Biberiye",
    ],
    price: 940,
    currency: "₺",
    imageUrl:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
    prepTimeMinutes: 20,
    calories: 780,
    tags: ["popular", "chef"],
    allergens: ["Süt Ürünleri", "Gluten"],
    portions: [
      {
        id: "std",
        label: "Standart Porsiyon (240g)",
        description: "Köz patlıcan beğendi ile tek kişilik ideal porsiyon",
        price: 940,
      },
      {
        id: "double",
        label: "Şefin Büyük Porsiyonu (360g)",
        description: "Ekstra dana kaburga dilimi ve fırın bebek patates ilaveli",
        price: 1290,
      },
    ],
    available: true,
    order: 1,
  },
  {
    id: "item-zirh-kebap",
    categoryId: "ana-yemekler",
    name: "Zırh Kıyması Acılı Odun Ateşi Kebap",
    shortDescription:
      "Meşe közünde pişmiş zırh kıyması, közlenmiş Urfa biberi, sumaklı soğan ve sıcak lavaş.",
    description:
      "Günlük zırhta çekilmiş Trakya kuzu ve dana eti harmanı; Urfa isot biberi ile dengelenmiş acılığı, köz domates-biber, ezme salata ve taş fırından sıcak lavaş ile sunulur.",
    ingredients: [
      "Zırh Kuzu & Dana Eti",
      "Urfa İsot Biberi",
      "Köz Domates & Biber",
      "Sumaklı Mor Soğan",
      "Taş Fırın Lavaş",
    ],
    price: 720,
    currency: "₺",
    imageUrl:
      "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=900&q=80",
    prepTimeMinutes: 18,
    calories: 710,
    tags: ["spicy", "popular"],
    allergens: ["Gluten"],
    portions: [
      {
        id: "1p",
        label: "1 Porsiyon (180g)",
        description: "Köz garnitür ve taş fırın lavaşı ile",
        price: 720,
      },
      {
        id: "1.5p",
        label: "1,5 Porsiyon (270g)",
        description: "Doyurucu 1,5 porsiyon kebap ve çift lavaş ile",
        price: 980,
      },
    ],
    available: true,
    order: 2,
  },
  {
    id: "item-antrikot",
    categoryId: "ana-yemekler",
    name: "28 Gün Dinlendirilmiş Izgara Antrikot",
    shortDescription:
      "Meşe ızgarasında mühürlenmiş dry-aged antrikot, fırın bebek patates ve chimichurri sos.",
    description:
      "Özel dolaplarda 28 gün dinlendirilmiş yüksek mermer dokulu dana antrikot; sarımsak konfi, biberiyeli bebek patates ve taze otlu chimichurri sos ile.",
    ingredients: [
      "Dry-Aged Dana Antrikot",
      "Biberiyeli Bebek Patates",
      "Sarımsak Konfi",
      "Chimichurri Sos",
      "Deniz Tuzu",
    ],
    price: 1150,
    currency: "₺",
    imageUrl:
      "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=80",
    prepTimeMinutes: 22,
    calories: 840,
    tags: ["chef"],
    allergens: [],
    portions: [
      {
        id: "300g",
        label: "300g Kesim",
        description: "Orta pişmiş önerilen klasik ızgara kesim",
        price: 1150,
      },
      {
        id: "420g",
        label: "420g Kemikli Özel Kesim",
        description: "Kemikli kalın kesim, ızgara kuşkonmaz eşliğinde",
        price: 1520,
      },
    ],
    available: true,
    order: 3,
  },
  {
    id: "item-mantarli-risotto",
    categoryId: "ana-yemekler",
    name: "Yabani Mantarlı & Kuşkonmazlı Risotto",
    shortDescription:
      "İtalyan carnaroli pirinci, ızgara kuşkonmaz, kestane mantarı ve taze kekik.",
    description:
      "Sebze suyunda ağır ağır bağlanmış kremsi carnaroli pirinci; sote kestane ve istiridye mantarları, ızgara yeşil kuşkonmaz uçları ve soğuk sıkım zeytinyağı ile.",
    ingredients: [
      "Carnaroli Pirinci",
      "Yeşil Kuşkonmaz",
      "Kestane & İstiridye Mantarı",
      "Taze Kekik",
      "Sızma Zeytinyağı",
    ],
    price: 560,
    currency: "₺",
    imageUrl:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80",
    prepTimeMinutes: 18,
    calories: 510,
    tags: ["vegetarian", "new"],
    allergens: [],
    portions: [
      {
        id: "std",
        label: "Standart Tabak",
        description: "Taze otlar ve sızma zeytinyağı dokunuşu ile",
        price: 560,
      },
      {
        id: "truffle",
        label: "Taze Trüf & Parmesan İlaveli",
        description: "Üzerine rendelenmiş 24 aylık parmesan ve siyah trüf dilimleri ile",
        price: 710,
      },
    ],
    available: true,
    order: 4,
  },
  {
    id: "item-fistikli-san-sebastian",
    categoryId: "tatlilar",
    name: "Boz Fıstık Ganaşlı San Sebastian",
    shortDescription:
      "Akışkan kıvamlı karamelize cheesecake, sıcak Antep boz fıstık pralin sosu ile.",
    description:
      "İçi kremsi ve akışkan, üstü hafif karamelize pişirilmiş imza San Sebastian cheesecake; masada üzerine dökülen ılık boz Antep fıstığı pralini ile servis edilir.",
    ingredients: [
      "Taze Krem Peynir",
      "Boz Antep Fıstığı Pralini",
      "Madagaskar Vanilyası",
      "Çiftlik Yumurtası",
    ],
    price: 340,
    currency: "₺",
    imageUrl:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=80",
    prepTimeMinutes: 6,
    calories: 510,
    tags: ["popular", "vegetarian"],
    allergens: ["Süt Ürünleri", "Yumurta", "Antep Fıstığı"],
    portions: [
      {
        id: "single",
        label: "Tek Dilim",
        description: "Sıcak boz fıstık pralin sosu ile",
        price: 340,
      },
      {
        id: "icecream",
        label: "Maraş Dondurmalı Özel Sunum",
        description: "Ekstra fıstık kıtırı ve kesme Maraş dondurması eşliğinde",
        price: 420,
      },
    ],
    available: true,
    order: 1,
  },
  {
    id: "item-tahinli-sufle",
    categoryId: "tatlilar",
    name: "Çifte Kavrulmuş Tahinli Çikolata Fondan",
    shortDescription:
      "%70 Belçika bitter çikolatalı sıcak akışkan kek, susam kıtırı ve kaymaklı dondurma.",
    description:
      "Sipariş anında fırınlanan akışkan kalpli Belçika çikolatalı ve Bozkır tahinli sıcak fondan; kavrulmuş susam krokanı ve ev yapımı vanilyalı dondurma topu ile.",
    ingredients: [
      "%70 Belçika Bitter Çikolata",
      "Bozkır Tahini",
      "Susam Krokan",
      "Vanilyalı Artizan Dondurma",
    ],
    price: 360,
    currency: "₺",
    imageUrl:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80",
    prepTimeMinutes: 14,
    calories: 560,
    tags: ["new", "vegetarian"],
    allergens: ["Gluten", "Süt Ürünleri", "Yumurta", "Susam"],
    portions: [
      {
        id: "single",
        label: "Tek Kişilik Sıcak Fondan",
        description: "1 top vanilyalı dondurma ile",
        price: 360,
      },
      {
        id: "double-icecream",
        label: "Çift Dondurmalı Paylaşımlık",
        description: "2 top dondurma ve ekstra tahin-çikolata sos ile",
        price: 440,
      },
    ],
    available: true,
    order: 2,
  },
  {
    id: "item-hibiskus-bergamot",
    categoryId: "icecekler",
    name: "Hibiskus & Bergamot Soğuk İksir",
    shortDescription:
      "Soğuk demlenmiş hibiskus çiçeği, bergamot özü, taze misket limonu ve biberiye.",
    description:
      "12 saat soğuk demlenmiş doğal hibiskus yaprakları, Akdeniz bergamot aroması, taze sıkılmış lime suyu ve doğal maden suyu ile hazırlanan ferahlatıcı imza içecek.",
    ingredients: [
      "Hibiskus Demlemesi",
      "Bergamot Özü",
      "Taze Misket Limonu",
      "Taze Biberiye",
      "Doğal Maden Suyu",
    ],
    price: 195,
    currency: "₺",
    imageUrl:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    prepTimeMinutes: 4,
    calories: 85,
    tags: ["new", "popular"],
    allergens: [],
    portions: [
      {
        id: "glass",
        label: "Kadeh (330 ml)",
        description: "Buzlu ve taze biberiye dalı ile tek kişilik",
        price: 195,
      },
      {
        id: "carafe",
        label: "Masa Sürahisi (1000 ml)",
        description: "3-4 kişilik paylaşımlık soğuk karaf",
        price: 510,
      },
    ],
    available: true,
    order: 1,
  },
  {
    id: "item-fistikli-affogato",
    categoryId: "icecekler",
    name: "Antep Fıstıklı Espresso Affogato",
    shortDescription:
      "%100 Arabica sıcak espresso, ev yapımı vanilyalı gelato ve kavrulmuş fıstık parçaları.",
    description:
      "Taze çekilmiş çift shot Arabica espresso ile buluşan vanilyalı artizan gelato; üzerinde kavrulmuş boz Antep fıstığı parçacıklarıyla tatlı bir kahve deneyimi.",
    ingredients: [
      "Double Shot Arabica Espresso",
      "Vanilyalı Gelato",
      "Kavrulmuş Antep Fıstığı",
    ],
    price: 185,
    currency: "₺",
    imageUrl:
      "https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?auto=format&fit=crop&w=900&q=80",
    prepTimeMinutes: 4,
    calories: 210,
    tags: ["popular", "vegetarian"],
    allergens: ["Süt Ürünleri", "Antep Fıstığı"],
    portions: [
      {
        id: "single",
        label: "Standart (Single Gelato)",
        description: "1 top gelato ve double espresso",
        price: 185,
      },
      {
        id: "double",
        label: "Duble Gelato & Fıstık Kremalı",
        description: "2 top gelato ve fincan kenarında Antep fıstığı ezmesi ile",
        price: 245,
      },
    ],
    available: true,
    order: 2,
  },
];
