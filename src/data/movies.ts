export type GenreCategory =
  | 'Action'
  | 'Comedy'
  | 'Drama'
  | 'Horror'
  | 'Sci-Fi'
  | 'Fantasy'
  | 'Documentary';

export interface SeasonSpec {
  season: number;
  episodes: number;
}

export interface Movie {
  id: number;
  imdbId: string;
  embedSeriesId?: string;
  title: string;
  hindiTitle?: string;
  year: number;
  runtime: string;
  maturity: string;
  rating: string;
  genre: string;
  category: GenreCategory;
  tags: GenreCategory[];
  director: string;
  cast: string[];
  synopsis: string;
  hindiSynopsis?: string;
  languages?: string[];
  seasons?: SeasonSpec[];
  contentType?: 'movie' | 'series';
  defaultSeason?: number;
  defaultEpisode?: number;
  embedUrl: string;
  thumbnailUrl: string;
  heroImageUrl?: string;
  featured?: boolean;
  shelves: ('trending' | 'new' | 'continue' | 'popular')[];
}

export const MOVIES: Movie[] = [
  {
    id: 17,
    imdbId: 'tt27369017',
    title: 'Hope',
    hindiTitle: 'होप (हिन्दी डब)',
    year: 2026,
    runtime: '2h 36m',
    maturity: 'R',
    rating: '7.8',
    genre: 'Sci-Fi · Thriller · Hindi Dubbed',
    category: 'Sci-Fi',
    tags: ['Sci-Fi', 'Horror', 'Action', 'Drama'],
    director: 'Na Hong-jin',
    cast: [
      'Hwang Jung-min',
      'Zo In-sung',
      'Jung Ho-yeon',
      'Michael Fassbender',
      'Alicia Vikander',
      'Taylor Russell',
      'Cameron Britton',
    ],
    synopsis:
      'Now streaming in Hindi Dubbed. After a mysterious extraterrestrial discovery rattles the remote coastal town of Hope Harbor near the DMZ, police chief Bum-seok and his community face an escalating fight for survival against an unearthly predator.',
    hindiSynopsis:
      'अब हिन्दी डब में उपलब्ध। डीएमजेड के पास स्थित सुदूर तटीय कस्बे होप हार्बर में एक रहस्यमयी परग्रही खोज के बाद, पुलिस प्रमुख बूम-सोक और पूरा कस्बा एक भयानक प्राणी के खिलाफ अस्तित्व की जंग लड़ता है।',
    languages: ['Hindi (Dubbed)', 'Korean', 'English'],
    embedUrl: 'https://bingeapi.st/embed/movie/tt27369017',
    thumbnailUrl: '/assets/aistudio/Screenshot_2026-12-12_133859_058b7d67.png',
    heroImageUrl: '/src/assets/images/hope_harbor_thriller_1797010926589.jpg',
    featured: true,
    shelves: ['trending', 'new', 'popular'],
  },
  {
    id: 16,
    imdbId: 'tt33764258',
    title: 'The Odyssey',
    hindiTitle: 'द ओडिसी',
    year: 2026,
    runtime: '2h 53m',
    maturity: 'R',
    rating: '8.9',
    genre: 'Action · Adventure · Drama',
    category: 'Action',
    tags: ['Action', 'Drama', 'Fantasy'],
    director: 'Christopher Nolan',
    cast: [
      'Matt Damon',
      'Tom Holland',
      'Anne Hathaway',
      'Robert Pattinson',
      'Zendaya',
      'Charlize Theron',
      'Lupita Nyong\'o',
      'Jon Bernthal',
    ],
    synopsis:
      'Following the fall of Troy, Odysseus, King of Ithaca, embarks on a perilous decade-long voyage across unforgiving seas, confronting mythic monsters, vengeful gods, and the trials of fate to return home.',
    hindiSynopsis:
      'ट्रॉय के पतन के बाद, इथाका के राजा ओडीसियस घर लौटने के लिए विशाल समुद्रों, पौराणिक राक्षसों और देवताओं की परीक्षाओं से भरी दस साल की खतरनाक यात्रा पर निकलते हैं।',
    languages: ['English', 'Hindi'],
    embedUrl: 'https://bingeapi.st/embed/movie/tt33764258',
    thumbnailUrl: '/assets/aistudio/Screenshot_2026-12-12_133604_385b3360.png',
    heroImageUrl: '/src/assets/images/the_odyssey_epic_1797009985447.jpg',
    featured: true,
    shelves: ['trending', 'new', 'popular'],
  },
  {
    id: 13,
    imdbId: 'tt9288030',
    title: 'Reacher',
    contentType: 'series',
    year: 2022,
    runtime: '4 Seasons · 32 Eps',
    maturity: 'TV-MA',
    rating: '8.0',
    genre: 'Action · Crime · Thriller',
    category: 'Action',
    tags: ['Action', 'Drama'],
    director: 'Nick Santora',
    cast: [
      'Alan Ritchson',
      'Maria Sten',
      'Malcolm Goodwin',
      'Willa Fitzgerald',
      'Serinda Swan',
    ],
    synopsis:
      'When retired U.S. Army Military Police investigator Jack Reacher drifts into quiet towns across America, he is pulled into deadly conspiracies involving crooked cops, ruthless syndicates, and secrets from his own past.',
    languages: ['English'],
    seasons: [
      { season: 1, episodes: 8 },
      { season: 2, episodes: 8 },
      { season: 3, episodes: 8 },
      { season: 4, episodes: 8 },
    ],
    defaultSeason: 1,
    defaultEpisode: 1,
    embedUrl: 'https://bingeapi.st/embed/tv/tt9288030/1/1',
    thumbnailUrl: '/assets/aistudio/Screenshot_2026-12-01_143747_2f09335e.png',
    featured: true,
    shelves: ['trending', 'new', 'popular'],
  },
  {
    id: 10,
    imdbId: 'tt22084616',
    title: 'Spider-Man: Brand New Day',
    hindiTitle: 'स्पाइडर-मैन: ब्रांड न्यू डे',
    year: 2026,
    runtime: '2h 25m',
    maturity: 'PG-13',
    rating: '8.8',
    genre: 'Action · Sci-Fi · Adventure',
    category: 'Action',
    tags: ['Action', 'Sci-Fi', 'Drama'],
    director: 'Destin Daniel Cretton',
    cast: ['Tom Holland', 'Zendaya', 'Mark Ruffalo', 'Jon Bernthal', 'Sadie Sink'],
    synopsis:
      'Starting fresh with the world unaware of his secret identity, Peter Parker navigates street-level threats across New York alongside unexpected allies when a formidable new danger emerges.',
    hindiSynopsis:
      'दुनिया से अपनी असली पहचान छिपाकर एक नई शुरुआत करते हुए, पीटर पार्कर न्यूयॉर्क में नए खतरों और अनपेक्षित साथियों के बीच शहर की रक्षा करता है।',
    languages: ['English', 'Hindi'],
    embedUrl: 'https://bingeapi.st/embed/movie/tt22084616',
    thumbnailUrl: '/assets/aistudio/Screenshot_2026-12-01_121533_73a2381e.png',
    featured: true,
    shelves: ['trending', 'new', 'popular'],
  },
  {
    id: 1,
    imdbId: 'tt27988879',
    title: 'Ramayana: Part 1',
    hindiTitle: 'रामायण: भाग 1',
    year: 2026,
    runtime: '2h 48m',
    maturity: 'PG-13',
    rating: '8.9',
    genre: 'Fantasy · Drama · Action',
    category: 'Drama',
    tags: ['Drama', 'Action', 'Fantasy'],
    director: 'Nitesh Tiwari',
    cast: ['Ranbir Kapoor', 'Yash', 'Sai Pallavi'],
    synopsis:
      'Set across ancient kingdoms and sacred forests, an exiled prince sets out on an extraordinary odyssey of honor, devotion, and mythic warfare to confront an undefeated sovereign.',
    hindiSynopsis:
      'प्राचीन राज्यों और पवित्र वनों की पृष्ठभूमि में, एक वनवासी राजकुमार धर्म, भक्ति और महासंग्राम के मार्ग पर निकलकर एक अजेय सम्राट का सामना करता है।',
    languages: ['Hindi', 'English'],
    embedUrl: 'https://bingeapi.st/embed/movie/tt27988879',
    thumbnailUrl: '/assets/aistudio/ramayana_510a1f66.png',
    heroImageUrl: '/src/assets/images/cinema_ramayana_epic_1795949219318.jpg',
    featured: true,
    shelves: ['trending', 'new', 'popular'],
  },
  {
    id: 11,
    imdbId: 'tt3107288',
    title: 'The Flash',
    contentType: 'series',
    year: 2014,
    runtime: '9 Seasons',
    maturity: 'TV-PG',
    rating: '8.4',
    genre: 'Action · Sci-Fi · Superhero',
    category: 'Action',
    tags: ['Action', 'Sci-Fi', 'Drama'],
    director: 'Greg Berlanti & Andrew Kreisberg',
    cast: [
      'Grant Gustin',
      'Candice Patton',
      'Danielle Panabaker',
      'Carlos Valdes',
      'Tom Cavanagh',
    ],
    synopsis:
      'After being struck by lightning during a particle accelerator explosion, forensic scientist Barry Allen awakens from a coma with superhuman speed—protecting Central City across all 9 seasons.',
    seasons: [
      { season: 1, episodes: 23 },
      { season: 2, episodes: 23 },
      { season: 3, episodes: 23 },
      { season: 4, episodes: 23 },
      { season: 5, episodes: 22 },
      { season: 6, episodes: 19 },
      { season: 7, episodes: 18 },
      { season: 8, episodes: 20 },
      { season: 9, episodes: 13 },
    ],
    defaultSeason: 1,
    defaultEpisode: 1,
    embedUrl: 'https://bingeapi.st/embed/tv/tt3107288/1/1',
    thumbnailUrl: '/src/assets/images/flash_s2_e1_1796115703725.jpg',
    featured: true,
    shelves: ['trending', 'new', 'popular'],
  },
  {
    id: 14,
    imdbId: 'tt9419884',
    title: 'Doctor Strange in the Multiverse of Madness',
    year: 2022,
    runtime: '2h 06m',
    maturity: 'PG-13',
    rating: '6.9',
    genre: 'Action · Fantasy · Horror',
    category: 'Fantasy',
    tags: ['Action', 'Fantasy', 'Horror', 'Sci-Fi'],
    director: 'Sam Raimi',
    cast: [
      'Benedict Cumberbatch',
      'Elizabeth Olsen',
      'Chiwetel Ejiofor',
      'Benedict Wong',
      'Xochitl Gomez',
      'Rachel McAdams',
    ],
    synopsis:
      'Dr. Stephen Strange casts a forbidden spell that fractures the doorway to the multiverse, forcing him to journey through alternate realities alongside Wong and America Chavez to confront an unstoppable mystical threat.',
    languages: ['English'],
    embedUrl: 'https://bingeapi.st/embed/movie/453395',
    thumbnailUrl: '/src/assets/images/multiverse_portal_still_1796136287462.jpg',
    featured: true,
    shelves: ['trending', 'new', 'popular'],
  },
  {
    id: 15,
    imdbId: 'tt37539573',
    title: 'Gunmaaster G9',
    hindiTitle: 'गनमास्टर जी9',
    year: 2026,
    runtime: '2h 23m',
    maturity: 'A',
    rating: '8.6',
    genre: 'Action · Thriller',
    category: 'Action',
    tags: ['Action', 'Drama'],
    director: 'Aditya Datt',
    cast: ['Emraan Hashmi', 'Avneet Kaur', 'Genelia Deshmukh', 'Aparshakti Khurana'],
    synopsis:
      'Former secret operative Agent Eshwar—codenamed Agent G9—is forced back into a lethal underworld of firearms and espionage to protect his loved ones from a ruthless crime syndicate.',
    hindiSynopsis:
      'पूर्व सीक्रेट एजेंट ईश्वर उर्फ एजेंट जी9 को अपने प्रियजनों की रक्षा के लिए एक खतरनाक अपराध सिंडिकेट के खिलाफ फिर से हथियार उठाने पड़ते हैं।',
    languages: ['Hindi'],
    embedUrl: 'https://bingeapi.st/embed/movie/tt37539573',
    thumbnailUrl: '/src/assets/images/gunmaaster_g9_action_1796221574884.jpg',
    featured: true,
    shelves: ['trending', 'new', 'popular'],
  },
  {
    id: 4,
    imdbId: 'tt34384661',
    title: 'Godzilla Minus Zero',
    year: 2026,
    runtime: '2h 18m',
    maturity: 'PG-13',
    rating: '8.7',
    genre: 'Action · Sci-Fi · Horror',
    category: 'Action',
    tags: ['Action', 'Sci-Fi', 'Horror'],
    director: 'Takashi Yamazaki',
    cast: ['Ryunosuke Kamiki', 'Minami Hamabe'],
    synopsis:
      'In the aftermath of devastation, a fragile nation faces an unprecedented kaiju awakening from the deep Pacific—forcing survivors into a desperate fight across land, sea, and storm.',
    embedUrl: 'https://bingeapi.st/embed/movie/tt34384661',
    thumbnailUrl: '/assets/aistudio/Screenshot_2026-11-29_145754_02989594.png',
    heroImageUrl: '/src/assets/images/cinema_godzilla_zero_1795949219089.jpg',
    featured: true,
    shelves: ['trending', 'new', 'popular'],
  },
  {
    id: 3,
    imdbId: 'tt6203702',
    title: 'Baaghi 4',
    hindiTitle: 'बागी 4',
    year: 2025,
    runtime: '2h 24m',
    maturity: 'R',
    rating: '7.9',
    genre: 'Action · Thriller',
    category: 'Action',
    tags: ['Action', 'Drama'],
    director: 'A. Harsha',
    cast: ['Tiger Shroff', 'Sanjay Dutt', 'Sonam Bajwa'],
    synopsis:
      'Haunted by a betrayal that shattered his past, a relentless combat specialist descends into a ruthless underworld syndicate where survival demands crossing every line.',
    hindiSynopsis:
      'अतीत के एक गहरे विश्वासघात से आहत, एक जाँबाज़ योद्धा खतरनाक अंडरवर्ल्ड सिंडिकेट से टकराता है जहाँ जीवित रहने के लिए हर हद पार करनी पड़ती है।',
    languages: ['Hindi', 'English'],
    embedUrl: 'https://bingeapi.st/embed/movie/tt6203702',
    thumbnailUrl: '/assets/aistudio/Screenshot_2026-11-29_150058_4a6fbf32.png',
    heroImageUrl: '/src/assets/images/cinema_baaghi_action_1795949220298.jpg',
    featured: true,
    shelves: ['trending', 'continue', 'popular'],
  },
  {
    id: 6,
    imdbId: 'tt2056785',
    title: 'Wildwood',
    year: 2026,
    runtime: '1h 54m',
    maturity: 'PG',
    rating: '8.4',
    genre: 'Fantasy · Horror · Adventure',
    category: 'Fantasy',
    tags: ['Fantasy', 'Drama', 'Horror'],
    director: 'Travis Knight',
    cast: ['Peyton Elizabeth Lee', 'Carey Mulligan', 'Mahershala Ali'],
    synopsis:
      'When her baby brother is spirited away into an uncharted, forbidden forest beyond Portland, a resourceful young girl enters a secret realm of talking beasts and ancient magic.',
    embedUrl: 'https://bingeapi.st/embed/movie/tt2056785',
    thumbnailUrl: '/assets/aistudio/Screenshot_2026-11-29_150404_2f815de7.png',
    heroImageUrl: '/src/assets/images/cinema_wildwood_forest_1795949220708.jpg',
    featured: true,
    shelves: ['new', 'continue'],
  },
  {
    id: 9,
    imdbId: 'tt23790696',
    title: 'The Raja Saab',
    hindiTitle: 'द राजा साब',
    year: 2026,
    runtime: '2h 32m',
    maturity: 'PG-13',
    rating: '8.1',
    genre: 'Horror · Comedy · Fantasy',
    category: 'Horror',
    tags: ['Horror', 'Comedy', 'Fantasy'],
    director: 'Maruthi Dasari',
    cast: ['Prabhas', 'Malavika Mohanan', 'Sanjay Dutt'],
    synopsis:
      'Seeking fortune in an inherited ancestral palace, a charming heir uncovers centuries-old supernatural secrets—and an eccentric spirit who refuses to vacate the throne.',
    hindiSynopsis:
      'एक पुश्तैनी महल में अपनी किस्मत आज़माने आया वारिस सदियों पुराने अलौकिक रहस्यों और सिंहासन न छोड़ने वाली एक अनोखी आत्मा से रूबरू होता है।',
    languages: ['Hindi', 'English'],
    embedUrl: 'https://bingeapi.st/embed/movie/tt23790696',
    thumbnailUrl: '/assets/aistudio/Screenshot_2026-11-29_150619_dc9c5bfc.png',
    heroImageUrl: '/src/assets/images/cinema_raja_saab_1795949221479.jpg',
    featured: true,
    shelves: ['trending', 'popular'],
  },
  {
    id: 8,
    imdbId: 'tt41087705',
    title: 'He-Man and the Masters of the Universe',
    year: 2026,
    runtime: '2h 12m',
    maturity: 'PG-13',
    rating: '8.0',
    genre: 'Action · Sci-Fi · Comedy',
    category: 'Action',
    tags: ['Action', 'Sci-Fi', 'Comedy', 'Fantasy'],
    director: 'Marcel Walz',
    cast: ['Nicholas Galitzine', 'Camila Mendes', 'Idris Elba'],
    synopsis:
      'When cosmic darkness threatens Eternia, a banished champion reclaims the Sword of Power to unite heroic warriors against Skeletor’s rising legions.',
    embedUrl: 'https://bingeapi.st/embed/movie/tt41087705',
    thumbnailUrl: '/assets/aistudio/Screenshot_2026-11-29_151744_6f152d07.png',
    shelves: ['trending', 'new', 'popular'],
  },
  {
    id: 2,
    imdbId: 'tt39390582',
    title: 'Hanuman Ansh',
    hindiTitle: 'हनुमान अंश',
    year: 2026,
    runtime: '2h 05m',
    maturity: 'PG',
    rating: '8.2',
    genre: 'Drama · Devotional',
    category: 'Drama',
    tags: ['Drama', 'Fantasy'],
    director: 'Vishal Chaturvedi',
    cast: ['Chandan Anand'],
    synopsis:
      'A spiritual biographical drama exploring faith, inner strength, and enduring legend as an ordinary life transforms through unwavering devotion.',
    hindiSynopsis:
      'आस्था, आंतरिक शक्ति और अटूट भक्ति पर आधारित एक आध्यात्मिक गाथा, जहाँ एक साधारण जीवन दिव्य समर्पण से असाधारण बन जाता है।',
    languages: ['Hindi', 'English'],
    embedUrl: 'https://bingeapi.st/embed/movie/tt39390582',
    thumbnailUrl: '/assets/aistudio/Screenshot_2026-11-29_151624_6dd817a3.png',
    shelves: ['new', 'popular'],
  },
  {
    id: 5,
    imdbId: 'tt43656794',
    title: 'Making Marie Antoinette',
    year: 2026,
    runtime: '1h 36m',
    maturity: 'PG-13',
    rating: '7.8',
    genre: 'Documentary · Drama',
    category: 'Documentary',
    tags: ['Documentary', 'Drama'],
    director: 'Eleanor Coppola',
    cast: ['Sofia Coppola', 'Kirsten Dunst'],
    synopsis:
      'An intimate behind-the-scenes portrait captured inside the halls of Versailles, illuminating the craft, rebellion, and tactile artistry behind the making of a modern classic.',
    embedUrl: 'https://bingeapi.st/embed/movie/tt43656794',
    thumbnailUrl: '/assets/aistudio/Screenshot_2026-11-29_151102_cfec41b1.png',
    heroImageUrl: '/src/assets/images/cinema_marie_documentary_1795949221480.jpg',
    shelves: ['continue', 'popular'],
  },
  {
    id: 7,
    imdbId: 'tt45368240',
    title: 'You Can See Everything',
    year: 2026,
    runtime: '1h 48m',
    maturity: 'R',
    rating: '8.3',
    genre: 'Documentary · Comedy',
    category: 'Documentary',
    tags: ['Documentary', 'Comedy', 'Drama'],
    director: 'Nathan Fielder & Lance Oppenheim',
    cast: ['Archival Subject Portraits'],
    synopsis:
      'A razor-sharp investigation into ambition, illusion, and Silicon Valley spectacle—tracing the rise and unraveling of Theranos through uncanny access and observation.',
    embedUrl: 'https://bingeapi.st/embed/movie/tt45368240',
    thumbnailUrl: '/assets/aistudio/Screenshot_2026-11-29_151406_8cf48b4f.png',
    shelves: ['new', 'continue'],
  },
];
