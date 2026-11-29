export type AppLanguage = 'en' | 'hi' | 'es' | 'ja';

export interface LanguageOption {
  code: AppLanguage;
  shortLabel: string;
  label: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', shortLabel: 'EN', label: 'English' },
  { code: 'hi', shortLabel: 'HI', label: 'हिन्दी (Hindi)' },
  { code: 'es', shortLabel: 'ES', label: 'Español' },
  { code: 'ja', shortLabel: 'JA', label: '日本語' },
];

export interface TranslationStrings {
  nav: {
    home: string;
    browse: string;
    myList: string;
    signIn: string;
    profile: string;
  };
  search: {
    button: string;
    placeholder: string;
    popularSearches: string;
    matchingTitles: string;
    noResults: string;
  };
  hero: {
    featuredTag: string;
    tagline: string;
    play: string;
    moreInfo: string;
  };
  sections: {
    trending: string;
    newReleases: string;
    continueWatching: string;
    top10: string;
    popular: string;
    allMovies: string;
    allMoviesSubtitle: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, TranslationStrings> = {
  en: {
    nav: {
      home: 'Home',
      browse: 'Browse Movies',
      myList: 'My List',
      signIn: 'Sign In',
      profile: 'Profile',
    },
    search: {
      button: 'Search',
      placeholder: 'Search titles...',
      popularSearches: 'Popular Searches',
      matchingTitles: 'Matching Titles',
      noResults: 'No results found',
    },
    hero: {
      featuredTag: 'VeloraStream Featured',
      tagline: 'Fresh Entertainment. Anytime.',
      play: 'Play',
      moreInfo: 'More Info',
    },
    sections: {
      trending: 'Trending Now',
      newReleases: 'New Releases',
      continueWatching: 'Continue Watching',
      top10: 'Top 10 on VeloraStream Today',
      popular: 'Popular on VeloraStream',
      allMovies: 'Browse Movies',
      allMoviesSubtitle: 'Filter by genre, search by cast or director, and stream instantly.',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      browse: 'फ़िल्में देखें',
      myList: 'मेरी सूची',
      signIn: 'साइन इन',
      profile: 'प्रोफ़ाइल',
    },
    search: {
      button: 'खोजें',
      placeholder: 'फ़िल्म खोजें...',
      popularSearches: 'लोकप्रिय खोजें',
      matchingTitles: 'मिलते-जुलते शीर्षक',
      noResults: 'कोई परिणाम नहीं मिला',
    },
    hero: {
      featuredTag: 'वेलोरस्ट्रीम विशेष',
      tagline: 'ताज़ा मनोरंजन। कभी भी।',
      play: 'चलाएं',
      moreInfo: 'अधिक जानकारी',
    },
    sections: {
      trending: 'अभी ट्रेंडिंग',
      newReleases: 'नई रिलीज़',
      continueWatching: 'देखना जारी रखें',
      top10: 'आज वेलोरस्ट्रीम पर टॉप 10',
      popular: 'वेलोरस्ट्रीम पर लोकप्रिय',
      allMovies: 'फ़िल्में ब्राउज़ करें',
      allMoviesSubtitle: 'शैली के अनुसार फ़िल्टर करें और तुरंत स्ट्रीम करें।',
    },
  },
  es: {
    nav: {
      home: 'Inicio',
      browse: 'Explorar',
      myList: 'Mi Lista',
      signIn: 'Iniciar sesión',
      profile: 'Perfil',
    },
    search: {
      button: 'Buscar',
      placeholder: 'Buscar títulos...',
      popularSearches: 'Búsquedas populares',
      matchingTitles: 'Resultados',
      noResults: 'Sin resultados',
    },
    hero: {
      featuredTag: 'Destacado en VeloraStream',
      tagline: 'Entretenimiento fresco. En cualquier momento.',
      play: 'Reproducir',
      moreInfo: 'Más info',
    },
    sections: {
      trending: 'Tendencias ahora',
      newReleases: 'Estrenos',
      continueWatching: 'Seguir viendo',
      top10: 'Top 10 en VeloraStream hoy',
      popular: 'Populares en VeloraStream',
      allMovies: 'Explorar películas',
      allMoviesSubtitle: 'Filtra por género o busca por título, director o reparto.',
    },
  },
  ja: {
    nav: {
      home: 'ホーム',
      browse: '映画一覧',
      myList: 'マイリスト',
      signIn: 'ログイン',
      profile: 'プロフィール',
    },
    search: {
      button: '検索',
      placeholder: 'タイトルを検索...',
      popularSearches: '人気の検索',
      matchingTitles: '検索結果',
      noResults: '該当なし',
    },
    hero: {
      featuredTag: 'VeloraStream 注目作品',
      tagline: 'いつでも新鮮なエンターテインメントを。',
      play: '再生',
      moreInfo: '詳細情報',
    },
    sections: {
      trending: '今すぐチェック',
      newReleases: '新着作品',
      continueWatching: '視聴中の作品',
      top10: '今日のVeloraStream TOP 10',
      popular: 'VeloraStreamで人気',
      allMovies: '映画を探す',
      allMoviesSubtitle: 'ジャンルやキーワードで映画を絞り込んで再生できます。',
    },
  },
};
