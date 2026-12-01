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
    featuredSeriesTag: string;
    tagline: string;
    play: string;
    moreInfo: string;
  };
  sections: {
    trending: string;
    series: string;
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
      featuredTag: 'VoriFlix Featured',
      featuredSeriesTag: 'VoriFlix Series',
      tagline: 'Fresh Entertainment. Anytime.',
      play: 'Play',
      moreInfo: 'More Info',
    },
    sections: {
      trending: 'Trending Now',
      series: 'TV Series',
      newReleases: 'New Releases',
      continueWatching: 'Continue Watching',
      top10: 'Top 10 on VoriFlix Today',
      popular: 'Popular on VoriFlix',
      allMovies: 'Browse Catalog',
      allMoviesSubtitle: 'Filter by format or genre, search by cast or director, and stream instantly.',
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
      featuredTag: 'वोरिफ्लिक्स विशेष',
      featuredSeriesTag: 'वोरिफ्लिक्स सीरीज़',
      tagline: 'ताज़ा मनोरंजन। कभी भी।',
      play: 'चलाएं',
      moreInfo: 'अधिक जानकारी',
    },
    sections: {
      trending: 'अभी ट्रेंडिंग',
      series: 'टीवी सीरीज़',
      newReleases: 'नई रिलीज़',
      continueWatching: 'देखना जारी रखें',
      top10: 'आज वोरिफ्लिक्स पर टॉप 10',
      popular: 'वोरिफ्लिक्स पर लोकप्रिय',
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
      featuredTag: 'Destacado en VoriFlix',
      featuredSeriesTag: 'Serie de VoriFlix',
      tagline: 'Entretenimiento fresco. En cualquier momento.',
      play: 'Reproducir',
      moreInfo: 'Más info',
    },
    sections: {
      trending: 'Tendencias ahora',
      series: 'Series de TV',
      newReleases: 'Estrenos',
      continueWatching: 'Seguir viendo',
      top10: 'Top 10 en VoriFlix hoy',
      popular: 'Populares en VoriFlix',
      allMovies: 'Explorar catálogo',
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
      featuredTag: 'VoriFlix 注目作品',
      featuredSeriesTag: 'VoriFlix シリーズ',
      tagline: 'いつでも新鮮なエンターテインメントを。',
      play: '再生',
      moreInfo: '詳細情報',
    },
    sections: {
      trending: '今すぐチェック',
      series: 'TVシリーズ',
      newReleases: '新着作品',
      continueWatching: '視聴中の作品',
      top10: '今日のVoriFlix TOP 10',
      popular: 'VoriFlixで人気',
      allMovies: 'カタログを探す',
      allMoviesSubtitle: 'ジャンルやキーワードで映画を絞り込んで再生できます。',
    },
  },
};
