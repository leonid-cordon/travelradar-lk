import { preferenceWeights, validPreferences } from './mexico-recommendations.js';
import { guideLink, language } from './locale.js';
import { hotelsEn } from './mexico-content-en.js';

const tulumGuide = '/ru/content/best-hotels-tulum-beach-zone-town-aldea-zama';

// Each list includes a guide to lodging in its district.
const hotelLists = {
  'cancun-hotel': {
    guide: '/ru/content/best-hotels-cancun-2026#hotel-picks',
    hotels: [
      {
        id: 'hyatt-ziva-cancun',
        name: 'Hyatt Ziva Cancun',
        photo: '/assets/images/my-journey/mexico-hotels/hyatt-ziva-cancun-room.webp',
        point: [-86.74188, 21.1359],
        officialBookingUrl: 'https://www.hyatt.com/ziva/en-US/canif-hyatt-ziva-cancun',
        fit: ['beach', 'resort'],
        reason: 'Курорт на мысе с пляжами по обе стороны и инфраструктурой для семейного отдыха.',
        check: 'Сравните категории номеров и условия питания.',
      },
      {
        id: 'krystal-cancun',
        name: 'Krystal Cancun',
        photo: '/assets/images/my-journey/mexico-hotels/krystal-cancun-room.webp',
        point: [-86.7449, 21.1345],
        officialBookingUrl: 'https://en.krystal-cancun.com/',
        bookingPath: '/bookcore/availability/krystalcancun/',
        fit: ['beach', 'budget', 'nightlife'],
        reason: 'Пляжная база на севере отельной зоны с доступом к её вечерней жизни.',
        check: 'Посмотрите состояние номера и свежие отзывы о шуме.',
      },
      {
        id: 'emporio-cancun',
        name: 'Emporio Cancun',
        photo: '/assets/images/my-journey/mexico-hotels/emporio-cancun-room.webp',
        point: [-86.77586, 21.07321],
        officialBookingUrl: 'https://booking.emporiohotels.com/bookcore/availability/tomorrow/hecancun/',
        bookingPath: '/bookcore/availability/hecancun/',
        fit: ['beach', 'quiet', 'budget'],
        reason: 'На юге отельной зоны, где курортный ритм спокойнее.',
        check: 'Проверьте пляжные условия. У южного побережья бывают более сильные волны.',
      },
    ],
  },
  'cancun-downtown': {
    guide: '/ru/content/where-to-stay-in-cancun-hotel-zone-vs-downtown#hotel-picks',
    hotels: [
      {
        id: 'ambiance-suites-cancun',
        name: 'Ambiance Suites Cancun',
        photo: '/assets/images/my-journey/mexico-hotels/ambiance-suites-cancun-room.webp',
        point: [-86.82543, 21.15099],
        officialBookingUrl: 'https://booking.easy-rez.com/ambiance-suites-cancun/en/home',
        fit: ['food', 'explore'],
        reason: 'Городская база для местной еды, транспорта и самостоятельных выездов.',
        check: 'Посмотрите маршрут до пляжа и остановок, которыми будете пользоваться.',
      },
      {
        id: 'ibis-cancun-centro',
        name: 'ibis Cancún Centro',
        photo: '/assets/images/my-journey/mexico-hotels/ibis-cancun-centro-room.webp',
        point: [-86.82501, 21.14363],
        officialBookingUrl: 'https://all.accor.com/hotel/7118/index.en.shtml',
        bookingSite: 'accor-ibis-centro',
        fit: ['budget', 'food'],
        reason: 'Сетевой городской отель у Plaza Las Américas для тех, кому важны магазины и повседневные маршруты.',
        check: 'Сверьте вместимость номера, включённый завтрак и время в пути до пляжа.',
      },
    ],
  },
  playa: {
    guide: '/ru/content/best-hotels-playa-del-carmen#central-playa',
    hotels: [
      {
        id: 'the-fives-downtown',
        name: 'The Fives Downtown Hotel & Residences',
        photo: '/assets/images/my-journey/mexico-hotels/the-fives-downtown-room.webp',
        point: [-87.07811, 20.62408],
        officialBookingUrl: 'https://www.hilton.com/en/hotels/cuncuqq-the-fives-downtown-hotel-and-residences/',
        fit: ['walk', 'food', 'nightlife'],
        reason: 'Центральная база рядом с Пятой авеню, ресторанами и пляжем.',
        check: 'Уточните, куда выходят окна номера и что пишут о вечернем шуме.',
      },
      {
        id: 'aloft-playa',
        name: 'Aloft Playa del Carmen',
        photo: '/assets/images/my-journey/mexico-hotels/aloft-playa-room.webp',
        point: [-87.06827, 20.63474],
        officialBookingUrl: 'https://www.marriott.com/en-us/hotels/cunla-aloft-playa-del-carmen/overview/',
        fit: ['walk', 'nightlife'],
        reason: 'Отель рядом с Пятой авеню, с бассейном на крыше и оживлённой атмосферой.',
        check: 'Сверьте шум с крыши, сторону номера и условия доступа к пляжному клубу.',
      },
    ],
  },
  'tulum-town': {
    guide: tulumGuide + '#town-la-veleta',
    hotels: [
      {
        id: 'una-vida-tulum',
        name: 'Una Vida Tulum',
        photo: '/assets/images/my-journey/mexico-hotels/una-vida-tulum-room.webp',
        point: [-87.475, 20.2127],
        galleryUrl: 'https://www.unavidatulum.com/gallery',
        officialBookingUrl: 'https://hotels.cloudbeds.com/es/reservation/Wd6ZRS',
        liveLodgingQuote: true,
        fit: ['budget'],
        reason: 'Бутик-отель в городской части Тулума. В путеводителе его рассматривают для более долгого проживания.',
        check: 'Проверьте путь пешком до нужных мест и транспорт до пляжа.',
      },
      {
        id: 'mimosa-tulum',
        name: 'Mimosa Tulum',
        photo: '/assets/images/my-journey/mexico-hotels/mimosa-tulum-room.webp',
        point: [-87.45575, 20.21411],
        officialBookingUrl: 'https://mimosatulum.com/',
        fit: ['budget', 'walk', 'food'],
        reason: 'Бутик-отель и хостел в центре Тулума. Есть отдельные номера и общий бассейн.',
        check: 'Выберите отдельный номер, если нужна приватность. Сверьте события у бассейна и дорогу до пляжа.',
      },
    ],
  },
  'tulum-beach': {
    guide: tulumGuide + '#beach-zone',
    hotels: [
      {
        id: 'la-zebra-tulum',
        name: 'La Zebra Tulum',
        photo: '/assets/images/my-journey/mexico-hotels/la-zebra-tulum-room.webp',
        point: [-87.45973, 20.14572],
        officialBookingUrl: 'https://www.hilton.com/en/hotels/cunlzlx-la-zebra/',
        fit: ['beach', 'nightlife'],
        reason: 'Отель у пляжа с более оживлённой атмосферой. В путеводителе его рассматривают и для семей.',
        check: 'Уточните расположение номера и условия пользования пляжем.',
      },
      {
        id: 'la-valise-tulum',
        name: 'La Valise Tulum',
        photo: '/assets/images/my-journey/mexico-hotels/la-valise-tulum-room.webp',
        point: [-87.46106, 20.1402],
        officialBookingUrl: 'https://www.lavalisetulum.com/book',
        fit: ['beach', 'quiet'],
        reason: 'Камерный бутик-отель для пар. У номеров со стороны моря и джунглей разное расположение.',
        check: 'Сверьте сторону номера и возрастные ограничения.',
      },
    ],
  },
  'tulum-aldea': {
    guide: tulumGuide + '#aldea-zama',
    hotels: [
      {
        id: 'aloft-tulum',
        name: 'Aloft Tulum',
        recommend: false,
        fit: [],
        reason: 'Практичная база между городом и побережьем, если хочется ездить в обе стороны.',
        check: 'Прямое бронирование пока не подтверждено. Уточните, принимает ли отель гостей на ваши даты.',
      },
      {
        id: 'kimpton-aluna-tulum',
        name: 'Aluna Resort Tulum',
        photo: '/assets/images/my-journey/mexico-hotels/kimpton-aluna-tulum-room.webp',
        point: [-87.45112, 20.20192],
        officialBookingUrl: 'https://alunatulumhotel.com/en/hotel-deals/',
        fit: ['quiet'],
        reason: 'Спокойный бутик-отель для тех, кому подходит база между центром и побережьем.',
        check: 'Уточните условия доступа к пляжному клубу и стоимость поездок до моря.',
      },
      {
        id: 'copal-tulum',
        name: 'Copal Tulum Hotel',
        photo: '/assets/images/my-journey/mexico-hotels/copal-tulum-room.webp',
        point: [-87.4618, 20.21146],
        officialBookingUrl: 'https://www.copaltulumhotel.com/',
        fit: ['quiet'],
        reason: 'Отель в Альдеа-Сама с бассейнами и апартаментами для самостоятельной поездки.',
        check: 'Сверьте оснащение номера и маршрут до нужного пляжа.',
      },
    ],
  },
  'playa-mujeres': {
    guide: '/ru/content/best-resorts-playa-mujeres#families',
    hotels: [
      {
        id: 'dreams-playa-mujeres',
        name: 'Dreams Playa Mujeres Golf & Spa Resort',
        photo: '/assets/images/my-journey/mexico-hotels/dreams-playa-mujeres-room.webp',
        point: [-86.81435, 21.2619],
        officialBookingUrl: 'https://www.hyatt.com/dreams/en-US/drepm-dreams-playa-mujeres',
        fit: ['beach', 'resort'],
        reason: 'Семейный курорт у моря с бассейнами и услугами на территории.',
        check: 'Проверьте категорию номера, доступ к бассейнам и возрастные правила детского клуба.',
      },
      {
        id: 'excellence-playa-mujeres',
        name: 'Excellence Playa Mujeres',
        photo: '/assets/images/my-journey/mexico-hotels/excellence-playa-mujeres-room.webp',
        point: [-86.80548, 21.24362],
        minimumAge: 18,
        officialBookingUrl: 'https://www.theexcellencecollection.com/resorts/cancun/excellence-resorts/excellence-playa-mujeres',
        board: 'all-inclusive',
        fit: ['beach', 'resort'],
        reason: 'Курорт у пляжа для взрослых с форматом «Всё включено». Подходит для поездки вдвоём.',
        check: 'Сверьте расположение номера и какие зоны доступны по выбранному тарифу.',
      },
    ],
  },
  'costa-mujeres': {
    guide: '/ru/content/best-adults-only-resorts-playa-mujeres-costa-mujeres',
    hotels: [
      {
        id: 'majestic-elegance-costa-mujeres',
        name: 'Majestic Elegance Costa Mujeres',
        photo: '/assets/images/my-journey/mexico-hotels/majestic-elegance-costa-mujeres-room.webp',
        point: [-86.81812, 21.2812],
        officialBookingUrl: 'https://www.majestic-resorts.com/costa-mujeres/resorts/majestic-elegance-costa-mujeres',
        fit: ['beach', 'resort'],
        reason: 'Курорт у пляжа с выделенной секцией для взрослых.',
        check: 'Уточните секцию номера, доступ к нужным бассейнам и условия трансфера.',
      },
      {
        id: 'catalonia-grand-costa-mujeres',
        name: 'Catalonia Grand Costa Mujeres All Suites & Spa',
        photo: '/assets/images/my-journey/mexico-hotels/catalonia-grand-costa-mujeres-room.webp',
        point: [-86.81684, 21.28699],
        officialBookingUrl: 'https://www.cataloniahotels.com/en/hotel/catalonia-grand-costa-mujeres',
        board: 'all-inclusive',
        fit: ['beach', 'resort'],
        reason: 'Пляжный курорт с семейной зоной бассейна и отдельной зоной для спокойного отдыха.',
        check: 'Сверьте вместимость люкса, условия детских занятий и доплаты за выбранную категорию.',
      },
    ],
  },
  playacar: {
    guide: '/ru/content/where-to-stay-playa-del-carmen#playacar',
    hotels: [
      {
        id: 'iberostar-waves-tucan',
        name: 'Iberostar Waves Tucán',
        photo: '/assets/images/my-journey/mexico-hotels/iberostar-waves-tucan-room.webp',
        point: [-87.09379, 20.60437],
        officialBookingUrl: 'https://www.iberostar.com/en/hotels/riviera-maya/iberostar-waves-tucan/',
        board: 'all-inclusive',
        fit: ['beach', 'resort'],
        reason: 'Семейный курорт рядом с пляжем Плаякара.',
        check: 'Сверьте корпус, путь до моря и условия проживания для вашего состава гостей.',
      },
      {
        id: 'viva-maya-playacar',
        name: 'Viva Maya by Wyndham',
        photo: '/assets/images/my-journey/mexico-hotels/viva-maya-playacar-room.webp',
        point: [-87.08994, 20.60689],
        officialBookingUrl: 'https://vivaresortsbywyndham.com/resorts/viva-maya-by-wyndham-riviera-maya-mexico/',
        bookingPath: 'https://booking.vivaresortsbywyndham.com/en/bookcore/availability/vimay/',
        board: 'all-inclusive',
        fit: ['beach', 'resort'],
        reason: 'Семейный курорт на пляже Плаякара с детским клубом и занятиями на территории.',
        check: 'Сверьте вместимость номера, возраст детей для клуба и условия выбранного тарифа.',
      },
    ],
  },
  'playa-inland': {
    guide: '/ru/content/where-to-stay-playa-del-carmen#downtown',
    hotels: [
      {
        id: 'hotel-plaza-playa',
        name: 'Hotel Plaza Playa',
        photo: '/assets/images/my-journey/mexico-hotels/hotel-plaza-playa-room.webp',
        point: [-87.07321, 20.6331],
        officialBookingUrl: 'https://hotelplazaplaya.com/reserva-online/',
        fit: ['walk', 'food'],
        reason: 'Городской отель между 25-й и 30-й авеню рядом с повседневными маршрутами.',
        check: 'Проверьте, куда выходят окна, и пройдите на карте от отеля до нужного пляжа.',
      },
      {
        id: 'hotel-12-bees-playa',
        name: 'Days Inn by Wyndham Playa del Carmen',
        photo: '/assets/images/my-journey/mexico-hotels/hotel-12-bees-playa-room.webp',
        point: [-87.07636, 20.63139],
        officialBookingUrl: 'https://www.wyndhamhotels.com/days-inn/playa-del-carmen-mexico/days-inn-playa-del-carmen',
        fit: ['walk', 'food'],
        reason: 'Городской отель на 30-й авеню с бассейном на крыше, в пешей доступности от центра.',
        check: 'Уточните часы работы крыши, сторону окон и маршрут до нужного пляжа.',
      },
    ],
  },
  'puerto-morelos': {
    guide: '/ru/content/where-to-stay-puerto-morelos-hotels',
    hotels: [
      {
        id: 'hacienda-morelos',
        name: 'Hacienda Morelos',
        photo: '/assets/images/my-journey/mexico-hotels/hacienda-morelos-room.webp',
        point: [-86.87674, 20.84628],
        officialBookingUrl: 'https://www.haciendamorelos.com/en',
        fit: ['beach', 'walk', 'food'],
        reason: 'Отель у берега рядом с главной площадью приморского посёлка.',
        check: 'Проверьте выбранный номер, доступ к пляжу и отправление интересующих экскурсий.',
      },
      {
        id: 'amar-inn-puerto-morelos',
        name: 'Amar Inn',
        photo: '/assets/images/my-journey/mexico-hotels/amar-inn-puerto-morelos-room.webp',
        point: [-86.87319, 20.85233],
        officialBookingUrl: 'https://www.amarinn.mx/',
        fit: ['quiet', 'walk'],
        reason: 'Небольшой семейный гостевой дом с завтраком в нескольких шагах от пляжа.',
        check: 'Сверьте оснащение номера, часы заезда и маршрут к главной площади.',
      },
    ],
  },
  mayakoba: {
    guide: '/ru/content/best-luxury-resorts-riviera-maya#mayakoba',
    hotels: [
      {
        id: 'fairmont-mayakoba',
        name: 'Fairmont Mayakoba',
        photo: '/assets/images/my-journey/mexico-hotels/fairmont-mayakoba-room.webp',
        point: [-87.0284, 20.68677],
        officialBookingUrl: 'https://www.fairmont-mayakoba.com/',
        fit: ['resort'],
        reason: 'Курорт с инфраструктурой на территории комплекса Майякоба.',
        check: 'Уточните, где находится номер и как добраться до моря. Сверьте включённое питание и услуги.',
      },
      {
        id: 'banyan-tree-mayakoba',
        name: 'Banyan Tree Mayakoba',
        photo: '/assets/images/my-journey/mexico-hotels/banyan-tree-mayakoba-room.webp',
        point: [-87.02887, 20.68279],
        officialBookingUrl: 'https://www.banyantree.com/mexico/mayakoba',
        fit: ['quiet', 'resort'],
        reason: 'Виллы с частными бассейнами среди лагун и мангров на территории Майякобы.',
        check: 'Сверьте расположение виллы относительно пляжа, включённое питание и сборы.',
      },
    ],
  },
  'akumal-bay': {
    guide: '/ru/content/best-resorts-akumal-snorkeling-turtles#on-the-bay',
    hotels: [
      {
        id: 'hotel-akumal-caribe',
        name: 'Hotel Akumal Caribe',
        photo: '/assets/images/my-journey/mexico-hotels/hotel-akumal-caribe-room.webp',
        point: [-87.31422, 20.39653],
        officialBookingUrl: 'https://hotelakumalcaribe.com/',
        fit: ['beach'],
        reason: 'Небольшой пляжный отель у главной бухты Акумаля.',
        check: 'Сверьте корпус, путь к берегу и формат питания.',
      },
      {
        id: 'secrets-akumal',
        name: 'Secrets Akumal Riviera Maya',
        photo: '/assets/images/my-journey/mexico-hotels/secrets-akumal-room.webp',
        point: [-87.31808, 20.39557],
        minimumAge: 18,
        officialBookingUrl: 'https://www.hyatt.com/secrets/en-US/searm-secrets-akumal-riviera-maya',
        board: 'all-inclusive',
        fit: ['beach', 'resort'],
        reason: 'Курорт для взрослых с форматом «Всё включено» у пляжа Акумаля.',
        check: 'Сверьте категорию номера, путь до воды и условия выбранной экскурсии.',
      },
    ],
  },
  'isla-mujeres-norte': {
    guide: '/ru/content/best-hotels-isla-mujeres#playa-norte',
    hotels: [
      {
        id: 'na-balam',
        name: 'Na Balam',
        photo: '/assets/images/my-journey/mexico-hotels/na-balam-room.webp',
        point: [-86.74951, 21.2613],
        officialBookingUrl: 'https://rbe.zaviaerp.com/?hotel=nabalam',
        galleryUrl: 'https://www.nabalam.com/#habitaciones',
        fit: ['beach', 'walk'],
        reason: 'Небольшой отель у северного пляжа острова.',
        check: 'Проверьте расположение номера, путь к воде и условия доступа к пляжу на ваши даты.',
      },
      {
        id: 'ixchel-beach-hotel',
        name: 'Ixchel Beach Hotel',
        photo: '/assets/images/my-journey/mexico-hotels/ixchel-beach-hotel-room.webp',
        point: [-86.75087, 21.25903],
        officialBookingUrl: 'https://www.ixchelbeachhotel.com/',
        fit: ['beach', 'walk', 'resort'],
        reason: 'Отель прямо на Плайя-Норте с бассейнами и обслуживанием у пляжа.',
        check: 'Уточните вид номера, вместимость и условия пользования шезлонгами.',
      },
    ],
  },
  'isla-mujeres-centro': {
    guide: '/ru/content/best-hotels-isla-mujeres#el-centro',
    hotels: [
      {
        id: 'posada-del-mar-isla-mujeres',
        name: 'Hotel Posada del Mar',
        photo: '/assets/images/my-journey/mexico-hotels/posada-del-mar-isla-mujeres-room.webp',
        point: [-86.75018, 21.25696],
        officialBookingUrl: 'https://www.hotelposadadelmar.mx/?lang=en',
        bookingPath: '/en/bookcore/availability/hotelposadadelmar/',
        fit: ['walk', 'food'],
        reason: 'Городской отель через дорогу от Плайя-Сентро, рядом с ресторанами и пассажирским причалом.',
        check: 'Проверьте расположение номера, вечерний шум и путь к нужному пляжу.',
      },
      {
        id: 'rocamar-isla-mujeres',
        name: 'Hotel Rocamar Panorámico',
        photo: '/assets/images/my-journey/mexico-hotels/rocamar-isla-mujeres-room.webp',
        point: [-86.74531, 21.25667],
        officialBookingUrl: 'https://www.rocamar-hotel.com/book-a-room',
        galleryUrl: 'https://www.rocamar-hotel.com/',
        fit: ['walk', 'food'],
        reason: 'Отель в центре острова с видом на Карибское море, рядом с ресторанами и набережной.',
        check: 'Сверьте вид номера и пеший маршрут до пляжа, на котором планируете купаться.',
      },
    ],
  },
  holbox: {
    guide: '/ru/content/best-hotels-holbox',
    hotels: [
      {
        id: 'casa-las-tortugas-holbox',
        name: 'Casa Las Tortugas',
        photo: '/assets/images/my-journey/mexico-hotels/casa-las-tortugas-holbox-room.webp',
        point: [-87.37792, 21.52549],
        minimumAge: 12,
        officialBookingUrl: 'https://holboxcasalastortugas.com/',
        galleryUrl: 'https://holboxcasalastortugas.com/en/',
        fit: ['beach', 'walk'],
        reason: 'Пляжный бутик-отель в пешей доступности от центра Хольбоша.',
        check: 'Проверьте категорию номера и способ добраться от парома с багажом.',
      },
      {
        id: 'villas-flamingos-holbox',
        name: 'Hotel Villas Flamingos',
        photo: '/assets/images/my-journey/mexico-hotels/villas-flamingos-holbox-room.webp',
        point: [-87.36641, 21.53248],
        officialBookingUrl: 'https://villasflamingos.com/',
        fit: ['beach', 'quiet'],
        reason: 'Пляжный отель с семейными номерами, в стороне от центра острова.',
        check: 'Уточните вместимость номера и способ добраться с багажом от причала.',
      },
    ],
  },
  'cozumel-san-miguel': {
    guide: '/ru/content/best-hotels-dive-resorts-cozumel',
    hotels: [
      {
        id: 'casa-mexicana-cozumel',
        name: 'Casa Mexicana Cozumel',
        photo: '/assets/images/my-journey/mexico-hotels/casa-mexicana-cozumel-room.webp',
        point: [-86.9468, 20.514],
        bookingSite: 'casa-mexicana',
        officialBookingUrl: 'https://casamexicanacozumel.com/en',
        fit: ['walk', 'food'],
        reason: 'Городской отель на набережной Сан-Мигеля.',
        check: 'Сверьте вид номера, пеший путь с багажом и причал выбранной экскурсии.',
      },
      {
        id: 'hotel-caribe-cozumel',
        name: 'Hotel Caribe Cozumel',
        photo: '/assets/images/my-journey/mexico-hotels/hotel-caribe-cozumel-room.webp',
        point: [-86.94633, 20.50985],
        bookingSite: 'hotel-caribe',
        officialBookingUrl: 'https://www.hotelcaribecozumel.com/en/reservation',
        fit: ['budget', 'walk', 'food'],
        reason: 'Городской отель с бассейном в глубине Сан-Мигеля. Удобен для прогулок по центру.',
        check: 'Уточните оснащение номера и маршрут от пассажирского причала с багажом.',
      },
    ],
  },
  'cozumel-north': {
    guide: '/ru/content/best-all-inclusive-resorts-cozumel',
    hotels: [
      {
        id: 'zel-cozumel',
        name: 'Zel Cozumel',
        photo: '/assets/images/my-journey/mexico-hotels/zel-cozumel-room.webp',
        point: [-86.9237, 20.55246],
        officialBookingUrl: 'https://www.melia.com/en/hotels/mexico/cozumel/melia-cozumel',
        fit: ['beach', 'resort'],
        reason: 'Курорт у пляжа Санта-Пилар. В путеводителе он указан под прежним названием Meliá Cozumel.',
        check: 'Уточните категорию номера, питание и условия доступа к пляжу.',
      },
      {
        id: 'westin-cozumel',
        name: 'The Westin Cozumel',
        photo: '/assets/images/my-journey/mexico-hotels/westin-cozumel-room.webp',
        point: [-86.92816, 20.5477],
        officialBookingUrl: 'https://www.marriott.com/en-us/hotels/czmwi-the-westin-cozumel/overview/',
        fit: ['resort', 'quiet'],
        reason: 'Курорт на северном побережье. Отель предлагает отдельный тариф «Всё включено».',
        check: 'Сверьте вход в море, условия выбранного тарифа и стоимость поездок в Сан-Мигель.',
      },
    ],
  },
  'cozumel-south': {
    guide: '/ru/content/best-all-inclusive-resorts-cozumel',
    hotels: [
      {
        id: 'iberostar-waves-cozumel',
        name: 'Iberostar Waves Cozumel',
        photo: '/assets/images/my-journey/mexico-hotels/iberostar-waves-cozumel-room.webp',
        point: [-87.02128, 20.37018],
        officialBookingUrl: 'https://www.iberostar.com/en/hotels/cozumel/iberostar-waves-cozumel/',
        fit: ['resort'],
        reason: 'Курорт на юго-западном берегу для отдыха с выездами к рифам.',
        check: 'Проверьте вход в воду, точку посадки на лодку и условия дайвинга отдельно от проживания.',
      },
      {
        id: 'allegro-cozumel',
        name: 'Allegro Cozumel',
        photo: '/assets/images/my-journey/mexico-hotels/allegro-cozumel-room.webp',
        point: [-87.02065, 20.3823],
        officialBookingUrl: 'https://www.barcelo.com/en-us/allegro-cozumel/',
        board: 'all-inclusive',
        fit: ['beach', 'resort'],
        reason: 'Курорт с пляжем Сан-Франсиско, форматом «Всё включено» и семейными занятиями.',
        check: 'Сверьте расположение корпуса, условия детских занятий и стоимость выезда к рифам.',
      },
    ],
  },
};

function districtHotels(area) {
  return Object.hasOwn(hotelLists, area) ? hotelLists[area] : null;
}

function localizeHotel(hotel) {
  if (!hotel || language !== 'en') return hotel;
  const [reason, check] = hotelsEn[hotel.id] || ['', 'Check the final rate and cancellation terms for your dates.'];
  return { ...hotel, reason, check };
}

export function getHotel(area, id) {
  return localizeHotel(districtHotels(area)?.hotels.find(hotel => hotel.id === id));
}

export function recommendHotels(area, preferences, selectedId, children = 0) {
  const source = districtHotels(area);
  if (!source) return null;
  const order = validPreferences(preferences);

  const matches = source.hotels
    .filter(hotel => hotel.recommend !== false || hotel.id === selectedId)
    .map(hotel => {
      const fit = order.filter(key => hotel.fit.includes(key));
      const score = fit.reduce((total, key) => total + preferenceWeights[order.indexOf(key)], 0);
      return { ...localizeHotel(hotel), fit, score };
    }).sort((left, right) => {
      const ageDifference = Number(Boolean(left.minimumAge)) - Number(Boolean(right.minimumAge));
      return (children > 0 ? ageDifference : 0) || right.score - left.score;
    });

  const selected = matches.find(hotel => hotel.id === selectedId);
  const hotels = selected ? [selected, ...matches.filter(hotel => hotel !== selected)] : matches;
  return { guide: guideLink(source.guide), hotels: hotels.slice(0, 2), otherHotels: hotels.slice(2) };
}
