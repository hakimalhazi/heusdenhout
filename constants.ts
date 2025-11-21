import { NewsItem, Project, Activity, CommunityLink, VisionPoint, BoardMember, Document } from './types';

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 1,
    title: "Succesvolle Opschoondag Heusdenhout",
    excerpt: "Afgelopen zaterdag hebben meer dan 50 buurtbewoners geholpen om onze wijk schoon te maken.",
    category: "Groen",
    date: "2023-10-15",
    imageUrl: "https://picsum.photos/800/600?random=1",
    content: "De jaarlijkse opschoondag was een groot succes. Dankzij de inzet van vele vrijwilligers zijn de parken en straten weer spic en span. Na afloop was er koffie en gebak in buurthuis De Grote Hout."
  },
  {
    id: 2,
    title: "Nieuw Verkeersplan Heusdenhoutseweg",
    excerpt: "De gemeente heeft de plannen gepresenteerd voor de herinrichting van de hoofdweg.",
    category: "Infrastructuur",
    date: "2023-10-10",
    imageUrl: "https://picsum.photos/800/600?random=2",
    content: "Er komen extra drempels en een duidelijkere fietsoversteekplaats. De werkzaamheden staan gepland voor Q1 2024. Bewoners kunnen tot eind deze maand reageren op de plannen."
  },
  {
    id: 3,
    title: "Zomerbuurtborrel",
    excerpt: "Kom gezellig kennismaken met je buren tijdens de jaarlijkse buurtborrel.",
    category: "Evenementen",
    date: "2023-09-28",
    imageUrl: "https://picsum.photos/800/600?random=3",
    content: "Op het plein bij de school organiseren we een gezellige middag met muziek, hapjes en drankjes. Iedereen is welkom vanaf 16:00 uur."
  },
  {
    id: 4,
    title: "Presentatie Visie 2040",
    excerpt: "Hoe ziet Heusdenhout er over 15 jaar uit? Denk mee tijdens de inloopavond.",
    category: "Wonen",
    date: "2023-11-01",
    imageUrl: "https://picsum.photos/800/600?random=9",
    content: "De wijkraad presenteert de conceptvisie voor 2040. Thema's zijn vergrijzing, vergroening en mobiliteit."
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Renovatie Speeltuin 't Eikeltje",
    description: "Volledige vernieuwing van de speeltoestellen en aanleg van een natuurspeeltuin.",
    status: "Lopend",
    progress: 65,
    imageUrl: "https://picsum.photos/800/600?random=4",
    location: "Eikenlaan 45",
    category: "Jeugd & Groen"
  },
  {
    id: 2,
    title: "Vergroening Winkelcentrum",
    description: "Meer bomen en plantenbakken rondom het winkelplein om hittestress tegen te gaan.",
    status: "Gepland",
    progress: 10,
    imageUrl: "https://picsum.photos/800/600?random=5",
    location: "Winkelcentrum Heusdenhout",
    category: "Leefbaarheid"
  },
  {
    id: 3,
    title: "Buurtpreventie App",
    description: "Opzetten van een digitale structuur voor buurtpreventie via WhatsApp.",
    status: "Voltooid",
    progress: 100,
    imageUrl: "https://picsum.photos/800/600?random=6",
    location: "Wijkbreed",
    category: "Veiligheid"
  }
];

export const ACTIVITIES: Activity[] = [
  {
    id: 1,
    title: "Inloopavond Wijkraad",
    date: "2023-11-02",
    time: "19:30 - 21:00",
    location: "Buurthuis De Grote Hout",
    category: "Algemeen",
    description: "Heeft u vragen of ideeën voor de wijk? Kom langs tijdens onze maandelijkse inloopavond."
  },
  {
    id: 2,
    title: "Sinterklaas Intocht",
    date: "2023-11-18",
    time: "14:00 - 16:00",
    location: "Start bij Winkelcentrum",
    category: "Jeugd",
    description: "De Sint komt weer naar Heusdenhout! Met pietenband en strooigoed."
  },
  {
    id: 3,
    title: "Klaverjas Toernooi",
    date: "2023-11-25",
    time: "20:00 - 23:00",
    location: "Café 't Trefpunt",
    category: "Senioren",
    description: "Gezellig kaarten met mooie prijzen. Inschrijven aan de bar."
  }
];

export const COMMUNITY_LINKS: CommunityLink[] = [
  { id: 1, name: "Basisschool De Parel", category: "Onderwijs", url: "#", description: "Openbare basisschool voor modern onderwijs." },
  { id: 2, name: "Huisartsenpraktijk Heusdenhout", category: "Zorg", url: "#", description: "Voor al uw medische vragen en afspraken." },
  { id: 3, name: "Voetbalvereniging PCP", category: "Verenigingen", url: "#", description: "Sportiviteit en gezelligheid voor jong en oud." },
  { id: 4, name: "Gemeente Breda - Meldingen", category: "Gemeente", url: "#", description: "Directe link naar BuitenBeter meldingen." },
  { id: 5, name: "Wijkagent Stefan", category: "Hulpdiensten", url: "#", description: "Contactinformatie wijkagent Heusdenhout." },
  { id: 6, name: "Tennisclub Heksenwiel", category: "Verenigingen", url: "#", description: "Gezellige tennisvereniging aan de rand van de wijk." },
];

export const VISION_POINTS: VisionPoint[] = [
  { id: 1, title: "Centrale Groene As", description: "Verbinding van parken via een doorlopende groene route.", theme: "Groen", year: 2030, coordinates: { x: 40, y: 50 } },
  { id: 2, title: "Levensloopbestendig Wonen", description: "Nieuwbouw appartementen voor senioren nabij voorzieningen.", theme: "Wonen", year: 2028, coordinates: { x: 60, y: 30 } },
  { id: 3, title: "Veilige Schoolzone", description: "Autoluwe zone rondom de basisscholen tijdens haal- en brengtijden.", theme: "Verkeer", year: 2025, coordinates: { x: 25, y: 40 } },
];

export const BOARD_MEMBERS: BoardMember[] = [
  { id: 1, name: "Jan de Vries", role: "Voorzitter", bio: "Woont al 40 jaar in Heusdenhout en zet zich in voor verbinding.", imageUrl: "https://picsum.photos/200/200?random=10", email: "voorzitter@wijkraadheusdenhout.nl" },
  { id: 2, name: "Els van de Berg", role: "Secretaris", bio: "Verantwoordelijk voor communicatie en notulen.", imageUrl: "https://picsum.photos/200/200?random=11", email: "secretaris@wijkraadheusdenhout.nl" },
  { id: 3, name: "Pieter Jansen", role: "Penningmeester", bio: "Zorgt voor een gezonde financiële huishouding.", imageUrl: "https://picsum.photos/200/200?random=12", email: "penningmeester@wijkraadheusdenhout.nl" },
  { id: 4, name: "Fatima Yilmaz", role: "Algemeen Lid", bio: "Focus op jeugd en speelvoorzieningen.", imageUrl: "https://picsum.photos/200/200?random=13", email: "jeugd@wijkraadheusdenhout.nl" },
];

export const DOCUMENTS: Document[] = [
  { id: 1, title: "Jaarverslag 2022", type: "PDF", date: "2023-02-15", category: "Jaarverslag" },
  { id: 2, title: "Notulen Vergadering September", type: "PDF", date: "2023-09-20", category: "Notulen" },
  { id: 3, title: "Wijkvisie 2025-2030 Concept", type: "PDF", date: "2023-08-01", category: "Beleid" },
  { id: 4, title: "Huishoudelijk Reglement", type: "PDF", date: "2021-01-01", category: "Beleid" },
];