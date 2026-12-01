export type GenreCategory =
  | 'Action'
  | 'Comedy'
  | 'Drama'
  | 'Horror'
  | 'Sci-Fi'
  | 'Fantasy'
  | 'Documentary';

export interface Movie {
  id: number;
  imdbId: string;
  title: string;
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
  embedUrl: string;
  thumbnailUrl: string;
  heroImageUrl?: string;
  featured?: boolean;
  shelves: ('trending' | 'new' | 'continue' | 'popular')[];
}

export const MOVIES: Movie[] = [
  {
    id: 10,
    imdbId: 'tt22084616',
    title: 'Spider-Man: Brand New Day',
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
    embedUrl: 'https://bingeapi.st/embed/movie/tt22084616',
    thumbnailUrl: '/assets/aistudio/Screenshot_2026-12-01_121533_73a2381e.png',
    featured: true,
    shelves: ['trending', 'new', 'popular'],
  },
  {
    id: 1,
    imdbId: 'tt27988879',
    title: 'Ramayana: Part 1',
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
    embedUrl: 'https://bingeapi.st/embed/movie/tt27988879',
    thumbnailUrl: '/assets/aistudio/ramayana_510a1f66.png',
    heroImageUrl: '/src/assets/images/cinema_ramayana_epic_1795949219318.jpg',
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
