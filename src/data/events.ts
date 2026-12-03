/**
 * Language keys used by the event records. Declared locally (rather than
 * imported from i18n) so the Express server can import this module without
 * pulling React into the server bundle.
 */
export type EventLang = "de" | "pl" | "en";

/**
 * Real, editable event data for the café calendar.
 *
 * This replaces the previous behaviour where "events" were invented on the fly
 * from Facebook posts and scattered across June 2026 by a hash function.
 * Everything the calendar shows now comes from this file.
 *
 * To publish a new month: append entries below. `date` is a plain ISO day
 * (no timezone), so it renders identically everywhere.
 *
 * NOTE: imgUrl values reuse stock photos already used elsewhere on the site.
 * Swap them for real photos of the actual dishes when you have them.
 */

export type CafeEventKind = "weekend-menu" | "concert" | "special";

export interface CafeEvent {
  id: string;
  /** ISO day, e.g. "2026-08-01" */
  date: string;
  kind: CafeEventKind;
  /** Main course price in EUR; omitted for events without a fixed price */
  priceEur?: number;
  imgUrl: string;
  facebookUrl: string;
  /** Headline shown on the calendar card */
  title: Record<EventLang, string>;
  /** Longer body text */
  description: Record<EventLang, string>;
  /** Optional starter served alongside (e.g. the Sunday chicken soup) */
  starter?: Record<EventLang, string>;
  /** Badge label */
  category: Record<EventLang, string>;
}

const FB_URL = "https://www.facebook.com/profile.php?id=61584459111985";

// Zdjecia lezace w public/ zamiast linkow do Unsplasha: tamte ID wygasly
// i sierpniowe oraz wrzesniowe wydarzenia zostaly bez obrazka.
// soup nadal wskazuje na Unsplash, bo nie mamy wlasnego zdjecia zupy.
const IMG = {
  meat: "/karta/schweineschnitzel.jpg",
  soup: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=600&auto=format&fit=crop",
  pasta: "/karta/spaghetti-bolognese.jpg",
  poultry: "/karta/haehnchenbrust.jpg"
};

const CAT_LUNCH: Record<EventLang, string> = {
  de: "Wochenend-Menü",
  pl: "Menu weekendowe",
  en: "Weekend Menu"
};

/** Badge for the Advent and Christmas breakfasts — not a weekend lunch. */
const CAT_FESTIVE: Record<EventLang, string> = {
  de: "Festliches Frühstück",
  pl: "Śniadanie świąteczne",
  en: "Festive Breakfast"
};

/** The chicken soup (rosół) served with every Sunday main course. */
const SUNDAY_SOUP: Record<EventLang, string> = {
  de: "Hausgemachte Hühnersuppe (Rosół)",
  pl: "Domowy rosół",
  en: "Homemade chicken soup (Rosół)"
};

export const CAFE_EVENTS: CafeEvent[] = [
  // ---------------------------------------------------------------- August 2026
  {
    id: "wm-2026-08-01",
    date: "2026-08-01",
    kind: "weekend-menu",
    priceEur: 12.9,
    imgUrl: IMG.pasta,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    title: {
      de: "Łazanki mit Weißkohl und Wurst",
      pl: "Łazanki z białą kapustą i kiełbasą",
      en: "Łazanki with white cabbage and sausage"
    },
    description: {
      de: "Hausgemachte Łazanki-Nudeln mit geschmortem Weißkohl und kräftiger Wurst — ein klassisches, herzhaftes Samstagsgericht.",
      pl: "Domowe łazanki z duszoną białą kapustą i aromatyczną kiełbasą — klasyka sobotniego obiadu.",
      en: "Homemade Łazanki noodles with braised white cabbage and hearty sausage — a classic, filling Saturday dish."
    }
  },
  {
    id: "wm-2026-08-02",
    date: "2026-08-02",
    kind: "weekend-menu",
    priceEur: 21.9,
    imgUrl: IMG.meat,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Rinderroulade mit Schlesischen Klößen",
      pl: "Rolada wołowa ze śląskimi kluskami",
      en: "Beef roulade with Silesian dumplings"
    },
    description: {
      de: "Zarte Rinderroulade mit Schlesischen Klößen und Roter Bete. Vorweg servieren wir unsere hausgemachte Hühnersuppe.",
      pl: "Delikatna rolada wołowa ze śląskimi kluskami i burakami. Na przystawkę domowy rosół.",
      en: "Tender beef roulade with Silesian dumplings and beetroot. Served after our homemade chicken soup."
    }
  },
  {
    id: "wm-2026-08-08",
    date: "2026-08-08",
    kind: "weekend-menu",
    priceEur: 6.9,
    imgUrl: IMG.soup,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    title: {
      de: "Erbsensuppe",
      pl: "Zupa grochowa",
      en: "Pea soup"
    },
    description: {
      de: "Deftige Erbsensuppe mit Würstchen und frischem Gemüse — wärmend, sättigend und hausgemacht.",
      pl: "Sycąca zupa grochowa z kiełbaskami i świeżymi warzywami — rozgrzewająca i domowa.",
      en: "Hearty pea soup with sausage and fresh vegetables — warming, filling and homemade."
    }
  },
  {
    id: "wm-2026-08-09",
    date: "2026-08-09",
    kind: "weekend-menu",
    priceEur: 16.9,
    imgUrl: IMG.meat,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Schweineschnitzel mit Erbsen & Möhren",
      pl: "Kotlet schabowy z groszkiem i marchewką",
      en: "Pork schnitzel with peas & carrots"
    },
    description: {
      de: "Goldbraunes Schweineschnitzel mit Erbsen & Möhren, Salzkartoffeln und frischem Salat. Vorweg unsere hausgemachte Hühnersuppe.",
      pl: "Złocisty kotlet schabowy z groszkiem i marchewką, ziemniakami i świeżą sałatką. Na przystawkę domowy rosół.",
      en: "Golden pork schnitzel with peas & carrots, boiled potatoes and fresh salad. Served after our homemade chicken soup."
    }
  },
  {
    id: "wm-2026-08-15",
    date: "2026-08-15",
    kind: "weekend-menu",
    priceEur: 12.9,
    imgUrl: IMG.pasta,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    title: {
      de: "Spaghetti Bolognese",
      pl: "Spaghetti Bolognese",
      en: "Spaghetti Bolognese"
    },
    description: {
      de: "Unsere Spaghetti Bolognese mit lange geschmorter Hackfleischsauce und frisch geriebenem Käse.",
      pl: "Nasze spaghetti bolognese z długo duszonym sosem mięsnym i świeżo startym serem.",
      en: "Our spaghetti bolognese with slow-simmered meat sauce and freshly grated cheese."
    }
  },
  {
    id: "wm-2026-08-16",
    date: "2026-08-16",
    kind: "weekend-menu",
    priceEur: 16.9,
    imgUrl: IMG.poultry,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Hähnchenbrust mit Kroketten",
      pl: "Pierś z kurczaka z krokietami",
      en: "Chicken breast with croquettes"
    },
    description: {
      de: "Gegrillte Hähnchenbrust mit knusprigen Kroketten und frischem Salat. Vorweg unsere hausgemachte Hühnersuppe.",
      pl: "Grillowana pierś z kurczaka z chrupiącymi krokietami i świeżą sałatką. Na przystawkę domowy rosół.",
      en: "Grilled chicken breast with crispy croquettes and fresh salad. Served after our homemade chicken soup."
    }
  },
  {
    id: "wm-2026-08-22",
    date: "2026-08-22",
    kind: "weekend-menu",
    priceEur: 6.9,
    imgUrl: IMG.soup,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    title: {
      de: "Kartoffelsuppe",
      pl: "Zupa ziemniaczana",
      en: "Potato soup"
    },
    description: {
      de: "Cremige Kartoffelsuppe nach Hausrezept, fein abgeschmeckt und mit frischen Kräutern serviert.",
      pl: "Kremowa zupa ziemniaczana według domowego przepisu, doprawiona i podana ze świeżymi ziołami.",
      en: "Creamy potato soup from our house recipe, finely seasoned and served with fresh herbs."
    }
  },
  {
    id: "wm-2026-08-23",
    date: "2026-08-23",
    kind: "weekend-menu",
    priceEur: 17.9,
    imgUrl: IMG.meat,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Schweinenacken mit Schlesischen Klößen",
      pl: "Karkówka ze śląskimi kluskami",
      en: "Pork neck with Silesian dumplings"
    },
    description: {
      de: "Saftiger Schweinenacken mit Schlesischen Klößen und Rotkohl. Vorweg unsere hausgemachte Hühnersuppe.",
      pl: "Soczysta karkówka ze śląskimi kluskami i czerwoną kapustą. Na przystawkę domowy rosół.",
      en: "Juicy pork neck with Silesian dumplings and red cabbage. Served after our homemade chicken soup."
    }
  },
  {
    id: "wm-2026-08-29",
    date: "2026-08-29",
    kind: "weekend-menu",
    priceEur: 14.9,
    imgUrl: IMG.meat,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    title: {
      de: "Rindergulasch mit Reis",
      pl: "Gulasz wołowy z ryżem",
      en: "Beef goulash with rice"
    },
    description: {
      de: "Langsam geschmortes Rindergulasch mit Reis — kräftig gewürzt und wunderbar zart.",
      pl: "Wolno duszony gulasz wołowy z ryżem — mocno przyprawiony i wyjątkowo delikatny.",
      en: "Slow-braised beef goulash with rice — richly spiced and beautifully tender."
    }
  },
  {
    id: "wm-2026-08-30",
    date: "2026-08-30",
    kind: "weekend-menu",
    priceEur: 18.9,
    imgUrl: IMG.meat,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Bauernschnitzel mit Bratkartoffeln",
      pl: "Kotlet po chłopsku z pieczonymi ziemniakami",
      en: "Farmer's schnitzel with fried potatoes"
    },
    description: {
      de: "Bauernschnitzel mit Speck, Spiegelei und knusprigen Bratkartoffeln. Vorweg unsere hausgemachte Hühnersuppe.",
      pl: "Kotlet po chłopsku z boczkiem, jajkiem sadzonym i chrupiącymi ziemniakami. Na przystawkę domowy rosół.",
      en: "Farmer's schnitzel with bacon, fried egg and crispy fried potatoes. Served after our homemade chicken soup."
    }
  },

  // ------------------------------------------------------------- September 2026
  // Przepisane 1:1 z plakatu „MITTAGESSEN IM SEPTEMBER / HAUSGEMACHT MIT LIEBE".
  // Ceny i skład dań pochodzą z plakatu — nic nie jest zmyślone. Każda niedziela
  // z rosołem, dokładnie tak, jak plakat pokazuje „Hühnersuppe +" przy każdym
  // niedzielnym daniu. Soboty i niedziele potwierdzone kalendarzem 2026.
  {
    id: "wm-2026-09-05",
    date: "2026-09-05",
    kind: "weekend-menu",
    priceEur: 15.0,
    imgUrl: IMG.pasta,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    title: {
      de: "Nudeln mit Hähnchen und Spinat",
      pl: "Makaron z kurczakiem i szpinakiem",
      en: "Pasta with chicken and spinach"
    },
    description: {
      de: "Penne in einer cremigen Sauce mit zartem Hähnchen und frischem Spinat.",
      pl: "Penne w kremowym sosie z delikatnym kurczakiem i świeżym szpinakiem.",
      en: "Penne in a creamy sauce with tender chicken and fresh spinach."
    }
  },
  {
    id: "wm-2026-09-06",
    date: "2026-09-06",
    kind: "weekend-menu",
    priceEur: 17.9,
    imgUrl: IMG.meat,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Pilzkotelett mit Kartoffeln und Salat",
      pl: "Kotlet z pieczarkami, ziemniaki i surówka",
      en: "Mushroom cutlet with potatoes and salad"
    },
    description: {
      de: "Pilzkotelett mit Kartoffeln und Salat. Vorweg servieren wir unsere hausgemachte Hühnersuppe.",
      pl: "Kotlet z pieczarkami z ziemniakami i surówką. Na przystawkę domowy rosół.",
      en: "Mushroom cutlet with potatoes and salad. Served after our homemade chicken soup."
    }
  },
  {
    id: "wm-2026-09-12",
    date: "2026-09-12",
    kind: "weekend-menu",
    priceEur: 7.5,
    imgUrl: IMG.soup,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    title: {
      de: "Zwiebelsuppe",
      pl: "Zupa cebulowa",
      en: "Onion soup"
    },
    description: {
      de: "Herzhafte französische Zwiebelsuppe mit überbackenem Käsebrot.",
      pl: "Sycąca francuska zupa cebulowa z grzanką zapiekaną serem.",
      en: "Hearty French onion soup with cheese-gratinated bread."
    }
  },
  {
    id: "wm-2026-09-13",
    date: "2026-09-13",
    kind: "weekend-menu",
    priceEur: 18.9,
    imgUrl: IMG.meat,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Nackenkotelett mit Kluski und angemachtem Weißkohl",
      pl: "Karkówka z kluskami i kapustą zasmażaną",
      en: "Pork neck cutlet with kluski and dressed white cabbage"
    },
    description: {
      de: "Nackenkotelett mit Kluski und angemachtem Weißkohl. Vorweg servieren wir unsere hausgemachte Hühnersuppe.",
      pl: "Karkówka z kluskami i białą kapustą zasmażaną. Na przystawkę domowy rosół.",
      en: "Pork neck cutlet with kluski and dressed white cabbage. Served after our homemade chicken soup."
    }
  },
  {
    id: "wm-2026-09-19",
    date: "2026-09-19",
    kind: "weekend-menu",
    priceEur: 11.9,
    imgUrl: IMG.soup,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    title: {
      de: "Bauerntopf",
      pl: "Garnek chłopski",
      en: "Farmer's pot"
    },
    description: {
      de: "Deftiger Eintopf mit Schweinefleisch, Gemüse, Kartoffeln und Kielbasa.",
      pl: "Treściwy jednogarnkowiec z wieprzowiną, warzywami, ziemniakami i kiełbasą.",
      en: "Hearty one-pot stew with pork, vegetables, potatoes and kielbasa."
    }
  },
  {
    id: "wm-2026-09-20",
    date: "2026-09-20",
    kind: "weekend-menu",
    priceEur: 22.5,
    imgUrl: IMG.meat,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Rouladen mit Kluski und Rotkohl",
      pl: "Rolady z kluskami i czerwoną kapustą",
      en: "Roulades with kluski and red cabbage"
    },
    description: {
      de: "Rouladen mit Kluski und Rotkohl. Vorweg servieren wir unsere hausgemachte Hühnersuppe.",
      pl: "Rolady z kluskami i czerwoną kapustą. Na przystawkę domowy rosół.",
      en: "Roulades with kluski and red cabbage. Served after our homemade chicken soup."
    }
  },
  {
    id: "wm-2026-09-26",
    date: "2026-09-26",
    kind: "weekend-menu",
    priceEur: 7.5,
    imgUrl: IMG.soup,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    title: {
      de: "Gurkensuppe",
      pl: "Zupa ogórkowa",
      en: "Cucumber soup"
    },
    description: {
      de: "Traditionelle polnische Gurkensuppe mit Kartoffeln, Karotten und Dill.",
      pl: "Tradycyjna zupa ogórkowa z ziemniakami, marchewką i koperkiem.",
      en: "Traditional Polish cucumber soup with potatoes, carrots and dill."
    }
  },
  {
    id: "wm-2026-09-27",
    date: "2026-09-27",
    kind: "weekend-menu",
    priceEur: 18.9,
    imgUrl: IMG.poultry,
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Devolay mit Kartoffeln und Salat",
      pl: "Dewolaj z ziemniakami i surówką",
      en: "Chicken Kiev with potatoes and salad"
    },
    description: {
      de: "Devolay mit Kartoffeln und Salat. Vorweg servieren wir unsere hausgemachte Hühnersuppe.",
      pl: "Dewolaj z ziemniakami i surówką. Na przystawkę domowy rosół.",
      en: "Chicken Kiev with potatoes and salad. Served after our homemade chicken soup."
    }
  },
  // --------------------------------------------------------------- October 2026
  // Z ulotki „Mittagessen im Oktober" (Café Martens & More). Zdjęcia: talerze wycięte z tej ulotki.
  {
    id: "wm-2026-10-04",
    date: "2026-10-04",
    kind: "weekend-menu",
    priceEur: 18.9,
    imgUrl: "/obiady/2026-10-04.jpg",
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Saftiger Schweinenacken mit Polnischen Klößen und Roter Bete",
      pl: "Soczysta karkówka z polskimi kluskami i buraczkami",
      en: "Juicy pork neck with Polish dumplings and beetroot"
    },
    description: {
      de: "Saftiger Schweinenacken mit Polnischen Klößen und Roter Bete. Vorweg servieren wir unsere hausgemachte Hühnersuppe.",
      pl: "Soczysta karkówka z polskimi kluskami i buraczkami. Na przystawkę domowy rosół.",
      en: "Juicy pork neck with Polish dumplings and beetroot. Served after our homemade chicken soup."
    }
  },
  {
    id: "wm-2026-10-11",
    date: "2026-10-11",
    kind: "weekend-menu",
    priceEur: 22.9,
    imgUrl: "/obiady/2026-10-11.jpg",
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Rinderroulade mit Polnischen Klößen und Salatvariation",
      pl: "Rolada wołowa z polskimi kluskami i zestawem surówek",
      en: "Beef roulade with Polish dumplings and a salad selection"
    },
    description: {
      de: "Rinderroulade mit Polnischen Klößen und Salatvariation. Vorweg servieren wir unsere hausgemachte Hühnersuppe.",
      pl: "Rolada wołowa z polskimi kluskami i zestawem surówek. Na przystawkę domowy rosół.",
      en: "Beef roulade with Polish dumplings and a salad selection. Served after our homemade chicken soup."
    }
  },
  {
    id: "wm-2026-10-18",
    date: "2026-10-18",
    kind: "weekend-menu",
    priceEur: 18.9,
    imgUrl: "/obiady/2026-10-18.jpg",
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Hackbällchen in Dillsoße mit Kartoffeln und Gewürzgurke",
      pl: "Pulpety w sosie koperkowym z ziemniakami i ogórkiem kiszonym",
      en: "Meatballs in dill sauce with potatoes and pickled cucumber"
    },
    description: {
      de: "Hackbällchen in Dillsoße mit Kartoffeln und Gewürzgurke. Vorweg servieren wir unsere hausgemachte Hühnersuppe.",
      pl: "Pulpety w sosie koperkowym z ziemniakami i ogórkiem kiszonym. Na przystawkę domowy rosół.",
      en: "Meatballs in dill sauce with potatoes and pickled cucumber. Served after our homemade chicken soup."
    }
  },
  {
    id: "wm-2026-10-25",
    date: "2026-10-25",
    kind: "weekend-menu",
    priceEur: 17.9,
    imgUrl: "/obiady/2026-10-25.jpg",
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Schnitzel mit Pfeffer- oder Rahmsoße, Kartoffelkroketten und Salat",
      pl: "Sznycel z sosem pieprzowym lub śmietanowym, krokietami ziemniaczanymi i sałatką",
      en: "Schnitzel with pepper or cream sauce, potato croquettes and salad"
    },
    description: {
      de: "Schnitzel nach Wahl mit Pfeffersoße oder Rahmsoße, dazu Kartoffelkroketten und Salatbeilage. Vorweg servieren wir unsere hausgemachte Hühnersuppe.",
      pl: "Sznycel do wyboru z sosem pieprzowym lub śmietanowym, do tego krokiety ziemniaczane i sałatka. Na przystawkę domowy rosół.",
      en: "Schnitzel with your choice of pepper or cream sauce, potato croquettes and a side salad. Served after our homemade chicken soup."
    }
  },

  // -------------------------------------------------------------- November 2026
  // Z ulotki „Unser November Menü — jeden Sonntag" (Café Martens & More).
  // Zdjęcia: talerze wycięte z tej ulotki.
  //
  // UWAGA do dat: ulotka podpisuje wszystkie pięć pozycji jako „Sonntag", ale
  // wydrukowane 07.11 i 21.11 wypadają w 2026 w SOBOTĘ. Nagłówek mówi „jeden
  // Sonntag", a październik też szedł co niedzielę, więc traktujemy 07 i 21 jako
  // literówki i wpisujemy kolejne niedziele: 1, 8, 15, 22, 29. Dania i ceny
  // zostają w kolejności z ulotki.
  {
    id: "wm-2026-11-01",
    date: "2026-11-01",
    kind: "weekend-menu",
    priceEur: 18.9,
    imgUrl: "/obiady/2026-11-01.jpg",
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Schweinenacken in leckerer Sauce",
      pl: "Karkówka w pysznym sosie",
      en: "Pork neck in a rich sauce"
    },
    description: {
      de: "Schweinenacken in leckerer Sauce, dazu wahlweise Klöße oder Kartoffeln und Salat oder Krautsalat. Vorweg servieren wir unsere hausgemachte Hühnersuppe.",
      pl: "Karkówka w pysznym sosie, do wyboru kluski lub ziemniaki oraz sałatka lub surówka z kapusty. Na przystawkę domowy rosół.",
      en: "Pork neck in a rich sauce, with your choice of dumplings or potatoes and a salad or coleslaw. Served after our homemade chicken soup."
    }
  },
  {
    id: "wm-2026-11-08",
    date: "2026-11-08",
    kind: "weekend-menu",
    priceEur: 17.9,
    imgUrl: "/obiady/2026-11-08.jpg",
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Schnitzel mit Rahm- oder Pfefferrahmsoße",
      pl: "Sznycel w sosie śmietanowym lub pieprzowo-śmietanowym",
      en: "Schnitzel with cream or pepper-cream sauce"
    },
    description: {
      de: "Schnitzel mit Rahmsoße oder Pfefferrahmsoße, dazu Pommes oder Kartoffeln und Salat. Vorweg servieren wir unsere hausgemachte Hühnersuppe.",
      pl: "Sznycel w sosie śmietanowym lub pieprzowo-śmietanowym, do tego frytki lub ziemniaki i sałatka. Na przystawkę domowy rosół.",
      en: "Schnitzel with cream sauce or pepper-cream sauce, with fries or potatoes and a salad. Served after our homemade chicken soup."
    }
  },
  {
    id: "wm-2026-11-15",
    date: "2026-11-15",
    kind: "weekend-menu",
    priceEur: 19.0,
    imgUrl: "/obiady/2026-11-15.jpg",
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Gemüseschnitzel überbacken oder Pariser Schnitzel",
      pl: "Sznycel warzywny zapiekany albo Sznycel paryski",
      en: "Baked vegetable schnitzel or Pariser Schnitzel"
    },
    description: {
      de: "Zur Wahl: Gemüseschnitzel mit frischem Gemüse und Käse überbacken, dazu Kartoffelbällchen und Salat — oder Pariser Schnitzel mit Zwiebelspeck und Champignons überbacken, dazu Kartoffelbällchen und Salat. Vorweg servieren wir unsere hausgemachte Hühnersuppe.",
      pl: "Do wyboru: sznycel warzywny zapiekany ze świeżymi warzywami i serem, do tego kuleczki ziemniaczane i sałatka — albo sznycel paryski zapiekany z boczkiem, cebulą i pieczarkami, do tego kuleczki ziemniaczane i sałatka. Na przystawkę domowy rosół.",
      en: "Your choice: vegetable schnitzel baked with fresh vegetables and cheese, with potato balls and salad — or Pariser Schnitzel baked with onion bacon and mushrooms, with potato balls and salad. Served after our homemade chicken soup."
    }
  },
  {
    id: "wm-2026-11-22",
    date: "2026-11-22",
    kind: "weekend-menu",
    priceEur: 22.9,
    imgUrl: "/obiady/2026-11-22.jpg",
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Roulade in Sauce mit Klößen und Rotkohl",
      pl: "Rolada w sosie z kluskami i czerwoną kapustą",
      en: "Roulade in sauce with dumplings and red cabbage"
    },
    description: {
      de: "Roulade in Sauce, dazu Klöße, Rotkohl und Rote Bete. Vorweg servieren wir unsere hausgemachte Hühnersuppe.",
      pl: "Rolada w sosie, do tego kluski, czerwona kapusta i buraczki. Na przystawkę domowy rosół.",
      en: "Roulade in sauce, with dumplings, red cabbage and beetroot. Served after our homemade chicken soup."
    }
  },
  {
    id: "wm-2026-11-29",
    date: "2026-11-29",
    kind: "weekend-menu",
    priceEur: 21.5,
    imgUrl: "/obiady/2026-11-29.jpg",
    facebookUrl: FB_URL,
    category: CAT_LUNCH,
    starter: SUNDAY_SOUP,
    title: {
      de: "Schweinebraten in Sauce mit Kartoffeln",
      pl: "Pieczeń wieprzowa w sosie z ziemniakami",
      en: "Roast pork in sauce with potatoes"
    },
    description: {
      de: "Schweinebraten in Sauce, dazu Kartoffeln und Rote Bete. Vorweg servieren wir unsere hausgemachte Hühnersuppe.",
      pl: "Pieczeń wieprzowa w sosie, do tego ziemniaki i buraczki. Na przystawkę domowy rosół.",
      en: "Roast pork in sauce, with potatoes and beetroot. Served after our homemade chicken soup."
    }
  },

  // -------------------------------------------------------------- Dezember 2026
  // Z dwoch ulotek swiatecznych (Café Martens & More). Zdjecia wyciete z ulotek.
  // To nie sa obiady weekendowe, tylko sniadania, stad inna etykieta i katalog.
  {
    id: "ev-2026-12-06-nikolaus",
    date: "2026-12-06",
    kind: "special",
    priceEur: 22.9,
    imgUrl: "/wydarzenia/2026-12-06.jpg",
    facebookUrl: FB_URL,
    category: CAT_FESTIVE,
    title: {
      de: "Nikolaus-Frühstück zum 2. Advent",
      pl: "Śniadanie mikołajkowe na 2. Adwent",
      en: "St Nicholas Breakfast for the 2nd Advent"
    },
    description: {
      de: "Festliches Nikolaus-Frühstück zum 2. Advent — mit einer kleinen Nikolaus-Überraschung! 22,90 € pro Person. Bitte rechtzeitig reservieren: 02823 4191522.",
      pl: "Świąteczne śniadanie mikołajkowe na 2. Adwent — z małą niespodzianką od Mikołaja! 22,90 € od osoby. Prosimy o wcześniejszą rezerwację: 02823 4191522.",
      en: "A festive St Nicholas breakfast for the second Advent — with a small St Nicholas surprise! €22.90 per person. Please reserve in good time: 02823 4191522."
    }
  },
  {
    id: "ev-2026-12-25-weihnachtsbuffet",
    date: "2026-12-25",
    kind: "special",
    priceEur: 32.0,
    imgUrl: "/wydarzenia/2026-12-25.jpg",
    facebookUrl: FB_URL,
    category: CAT_FESTIVE,
    title: {
      de: "Weihnachts-Frühstücks-Buffet — 1. Weihnachtstag",
      pl: "Świąteczny bufet śniadaniowy — 1. dzień świąt",
      en: "Christmas Breakfast Buffet — Christmas Day"
    },
    description: {
      de: "9:30 – 13:00 Uhr. Große Auswahl an frischen Brötchen und Brotsorten, Räucherfisch & Lachs, festliche Salate, Käse- und Wurstspezialitäten, warme Gerichte & weihnachtliche Suppen, Eierspeisen, Antipasti und vieles mehr. Kaffee, Tee und Säfte inklusive. 32,00 € pro Person — Kinder bis 3 Jahre gratis, Kinder von 4 bis 12 Jahre 50 % (16,00 €), ab 13 Jahre voller Preis. Reservierung erwünscht: 02823 4191522.",
      pl: "9:30 – 13:00. Duży wybór świeżych bułek i pieczywa, ryby wędzone i łosoś, świąteczne sałatki, sery i wędliny, dania na ciepło i świąteczne zupy, dania z jajek, antipasti i wiele więcej. Kawa, herbata i soki w cenie. 32,00 € od osoby — dzieci do 3 lat gratis, dzieci od 4 do 12 lat 50 % (16,00 €), od 13 lat pełna cena. Prosimy o rezerwację: 02823 4191522.",
      en: "9:30 – 13:00. A large selection of fresh rolls and breads, smoked fish & salmon, festive salads, cheese and cold cuts, warm dishes & Christmas soups, egg dishes, antipasti and much more. Coffee, tea and juices included. €32.00 per person — children up to 3 free, children 4 to 12 half price (€16.00), from 13 full price. Reservation requested: 02823 4191522."
    }
  },
  {
    id: "ev-2026-12-26-weihnachtsbuffet",
    date: "2026-12-26",
    kind: "special",
    priceEur: 32.0,
    imgUrl: "/wydarzenia/2026-12-26.jpg",
    facebookUrl: FB_URL,
    category: CAT_FESTIVE,
    title: {
      de: "Weihnachts-Frühstücks-Buffet — 2. Weihnachtstag",
      pl: "Świąteczny bufet śniadaniowy — 2. dzień świąt",
      en: "Christmas Breakfast Buffet — Boxing Day"
    },
    description: {
      de: "9:30 – 13:00 Uhr. Große Auswahl an frischen Brötchen und Brotsorten, Räucherfisch & Lachs, festliche Salate, Käse- und Wurstspezialitäten, warme Gerichte & weihnachtliche Suppen, Eierspeisen, Antipasti und vieles mehr. Kaffee, Tee und Säfte inklusive. 32,00 € pro Person — Kinder bis 3 Jahre gratis, Kinder von 4 bis 12 Jahre 50 % (16,00 €), ab 13 Jahre voller Preis. Reservierung erwünscht: 02823 4191522.",
      pl: "9:30 – 13:00. Duży wybór świeżych bułek i pieczywa, ryby wędzone i łosoś, świąteczne sałatki, sery i wędliny, dania na ciepło i świąteczne zupy, dania z jajek, antipasti i wiele więcej. Kawa, herbata i soki w cenie. 32,00 € od osoby — dzieci do 3 lat gratis, dzieci od 4 do 12 lat 50 % (16,00 €), od 13 lat pełna cena. Prosimy o rezerwację: 02823 4191522.",
      en: "9:30 – 13:00. A large selection of fresh rolls and breads, smoked fish & salmon, festive salads, cheese and cold cuts, warm dishes & Christmas soups, egg dishes, antipasti and much more. Coffee, tea and juices included. €32.00 per person — children up to 3 free, children 4 to 12 half price (€16.00), from 13 full price. Reservation requested: 02823 4191522."
    }
  }
];

/** Parse the ISO day into a local Date without timezone drift. */
export function eventDate(ev: CafeEvent): Date {
  const [y, m, d] = ev.date.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/** Events from the given list falling in a year/month (month is 0-indexed). */
export function filterEventsForMonth(list: CafeEvent[], year: number, month: number): CafeEvent[] {
  return list
    .filter(ev => {
      const d = eventDate(ev);
      return d.getFullYear() === year && d.getMonth() === month;
    })
    .sort((a, b) => a.date.localeCompare(b.date));
}

/** Convenience wrapper over the bundled seed data. */
export function getEventsForMonth(year: number, month: number): CafeEvent[] {
  return filterEventsForMonth(CAFE_EVENTS, year, month);
}

/** Months (as "YYYY-M") that contain at least one event — used to hint navigation. */
export function getMonthsWithEvents(): string[] {
  return Array.from(
    new Set(
      CAFE_EVENTS.map(ev => {
        const d = eventDate(ev);
        return `${d.getFullYear()}-${d.getMonth()}`;
      })
    )
  ).sort();
}

export function formatPrice(priceEur: number | undefined, language: EventLang): string {
  if (priceEur === undefined) return "";
  const value = priceEur.toFixed(2).replace(".", ",");
  return language === "en" ? `€${priceEur.toFixed(2)}` : `${value} €`;
}
