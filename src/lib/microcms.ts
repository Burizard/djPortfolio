import { createClient, type MicroCMSImage, type MicroCMSListContent, type MicroCMSObjectContent } from 'microcms-js-sdk';

export interface SiteConfig extends MicroCMSObjectContent {
  artistName: string;
  tagline: string;
  aboutBio?: string;
  aboutBioJa?: string;
  genres?: string | string[];
  heroImage?: MicroCMSImage;
  heroCtaText?: string;
  heroCtaUrl?: string;
  bookingEmail?: string;
  instagramUrl?: string;
  soundcloudUrl?: string;
  spotifyUrl?: string;
  youtubeUrl?: string;
  xUrl?: string;
  raUrl?: string;
  mixcloudUrl?: string;
  bandcampUrl?: string;
  noteUrl?: string;
}

export interface EventCategory extends MicroCMSListContent {
  name?: string;
}

export interface DjEvent extends MicroCMSListContent {
  date: string;
  title: string;
  location: string;
  link: string;
  content?: string;
  category?: EventCategory | EventCategory[] | null;
  // Optional fallback/legacy fields
  venue?: string;
  city?: string;
  ticketUrl?: string;
  status?: ('upcoming' | 'sold_out' | 'free')[] | 'upcoming' | 'sold_out' | 'free';
}

export type MusicCategory = 'Original' | 'DJ MIX' | 'SINGLE' | 'COMPILATION';

export interface MusicItem extends MicroCMSListContent {
  title: string;
  image: MicroCMSImage;
  category: MusicCategory[] | MusicCategory;
  link: string;
}

export interface PosterItem extends MicroCMSListContent {
  title: string;
  image: MicroCMSImage;
  eventLocation: string;
  eventDate: string;
  link?: string;
}

export interface PortfolioData {
  site: SiteConfig;
  events: DjEvent[];
  music: MusicItem[];
  posters: PosterItem[];
  isUsingFallback: boolean;
}

function normalizeServiceDomain(raw: string | undefined): string {
  if (!raw) return '';
  return raw
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/\.microcms\.io.*$/i, '')
    .replace(/\/.*$/, '');
}

const serviceDomain = normalizeServiceDomain(import.meta.env.MICROCMS_SERVICE_DOMAIN);
const apiKey = import.meta.env.MICROCMS_API_KEY?.trim();

const hasCredentials =
  Boolean(serviceDomain) &&
  Boolean(apiKey) &&
  serviceDomain !== 'your-service-domain' &&
  apiKey !== 'your-api-key';

const client = hasCredentials
  ? createClient({
      serviceDomain,
      apiKey,
    })
  : null;

/**
 * Fallback data rendered when microCMS credentials are not yet configured
 * or an endpoint has not been created yet.
 */
const FALLBACK_SITE: SiteConfig = {
  id: 'fallback-site',
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
  artistName: 'Burizard',
  tagline: 'VRChat / TOKYO — BASS / SWING',
  aboutBio:
    'VRChat-based DJ who delivers a unique blend of heavy bass and swing-infused rhythms. With the conviction of "Defrost The Floor", he focuses on creating an immersive experience, making every set a memorable journey through sound.',
  aboutBioJa:
    `VRChatを拠点に活動。重厚なベースとSwing感が溢れたリズムを軸にサウンドを展開し、クラブミュージックの魅力を伝えるDJ。
    "Defrost the Floor（フロアを解凍する）" をモットーに、ゆったりとしたミックスと最高の選曲のプレイスタイルを追求している。`,
  genres: 'ELECTRO SWING, BASS HOUSE, Drum&Bass, Glitch Hop',
  heroImage: {
    url: '/images/hero.svg',
    width: 1600,
    height: 900,
  },
  heroCtaText: 'LISTEN LATEST MIX',
  heroCtaUrl: '#creatives',
  bookingEmail: 'booking@example.com',
  instagramUrl: 'https://instagram.com',
  soundcloudUrl: 'https://soundcloud.com/burizard',
  spotifyUrl: 'https://open.spotify.com',
  youtubeUrl: 'https://youtube.com',
  xUrl: 'https://x.com/Burizard_Gaming',
  raUrl: 'https://ra.co',
  bandcampUrl: 'https://burizard.bandcamp.com',
  mixcloudUrl: 'https://www.mixcloud.com/Burizard/?utm_medium=share&utm_source=clipboard&utm_content=profile&utm_term=VXNlcjo1NDE0NTMxNA%3D%3D',
  noteUrl: 'https://note.com/rich_toad5915',
};

const FALLBACK_EVENTS: DjEvent[] = [
  {
    id: 'evt-1',
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
    title: 'SUBTERRANEAN VOL. 14',
    date: '2026-12-19T14:00:00.000Z',
    location: 'WOMB — SHIBUYA, TOKYO',
    link: 'https://ra.co',
    status: ['upcoming'],
  },
  {
    id: 'evt-2',
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
    title: 'ZERO STATE ALL NIGHT LONG',
    date: '2026-12-26T13:00:00.000Z',
    location: 'VENT — OMOTESANDO, TOKYO',
    link: 'https://ra.co',
    status: ['upcoming'],
  },
  {
    id: 'evt-3',
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
    title: 'COUNTDOWN FREQUENCY',
    date: '2026-12-31T12:00:00.000Z',
    location: 'CIRCUS — OSAKA',
    link: 'https://ra.co',
    status: ['sold_out'],
  },
];

const FALLBACK_MUSIC: MusicItem[] = [
  {
    id: 'mus-1',
    createdAt: '2026-11-01T00:00:00.000Z',
    updatedAt: '2026-11-01T00:00:00.000Z',
    category: ['Original'],
    title: 'NIGHTFALL PROTOCOL (EP)',
    image: { url: '/images/art-1.svg', width: 800, height: 800 },
    link: 'https://soundcloud.com',
  },
  {
    id: 'mus-2',
    createdAt: '2026-09-01T00:00:00.000Z',
    updatedAt: '2026-09-01T00:00:00.000Z',
    category: ['DJ MIX'],
    title: 'CONCRETE ECHO — LIVE AT WOMB',
    image: { url: '/images/art-2.svg', width: 800, height: 800 },
    link: 'https://soundcloud.com',
  },
  {
    id: 'mus-3',
    createdAt: '2026-07-01T00:00:00.000Z',
    updatedAt: '2026-07-01T00:00:00.000Z',
    category: ['SINGLE'],
    title: 'STATIC HORIZON',
    image: { url: '/images/art-3.svg', width: 800, height: 800 },
    link: 'https://open.spotify.com',
  },
];

const FALLBACK_POSTERS: PosterItem[] = [
  {
    id: 'pos-1',
    createdAt: '2026-11-01T00:00:00.000Z',
    updatedAt: '2026-11-01T00:00:00.000Z',
    title: 'SUBTERRANEAN VOL. 14',
    eventLocation: 'WOMB TOKYO',
    eventDate: '2026-12-19T14:00:00.000Z',
    image: { url: '/images/poster-1.svg', width: 800, height: 1130 },
  },
  {
    id: 'pos-2',
    createdAt: '2026-10-01T00:00:00.000Z',
    updatedAt: '2026-10-01T00:00:00.000Z',
    title: 'MONOLITH 008',
    eventLocation: 'VENT OMOTESANDO',
    eventDate: '2026-10-24T14:00:00.000Z',
    image: { url: '/images/poster-2.svg', width: 800, height: 1130 },
  },
  {
    id: 'pos-3',
    createdAt: '2026-08-01T00:00:00.000Z',
    updatedAt: '2026-08-01T00:00:00.000Z',
    title: 'ACID TRANSMISSION',
    eventLocation: 'CIRCUS OSAKA',
    eventDate: '2026-08-15T13:00:00.000Z',
    image: { url: '/images/poster-3.svg', width: 800, height: 1130 },
  },
];

/**
 * Fetches all portfolio data from microCMS at build time.
 * Falls back to sample data if credentials are missing or an endpoint is not yet created.
 */
export async function getPortfolioData(): Promise<PortfolioData> {
  if (!client) {
    return {
      site: FALLBACK_SITE,
      events: FALLBACK_EVENTS,
      music: FALLBACK_MUSIC,
      posters: FALLBACK_POSTERS,
      isUsingFallback: true,
    };
  }

  // Include events happening today in JST (UTC+9): midnight JST = previous UTC day 15:00:00.000Z
  const jstTodayStr = new Date(Date.now() + 9 * 3_600_000).toISOString().slice(0, 10);
  const startOfTodayJstUtc = new Date(`${jstTodayStr}T00:00:00+09:00`).getTime();
  const filterAfterIso = new Date(startOfTodayJstUtc - 1).toISOString();

  const eventsEndpoint = import.meta.env.MICROCMS_EVENTS_ENDPOINT || 'events';
  const musicEndpoint = import.meta.env.MICROCMS_MUSIC_ENDPOINT || 'music';
  const posterEndpoint = import.meta.env.MICROCMS_POSTER_ENDPOINT || 'poster';

  const [siteResult, eventsResult, musicResult, posterResult] = await Promise.allSettled([
    client.getObject<SiteConfig>({ endpoint: 'site' }),
    client.getList<DjEvent>({
      endpoint: eventsEndpoint,
      queries: {
        orders: 'date',
        filters: `date[greater_than]${filterAfterIso}`,
        limit: 50,
      },
    }),
    client.getList<MusicItem>({
      endpoint: musicEndpoint,
      queries: {
        orders: '-createdAt',
        limit: 50,
      },
    }),
    client.getList<PosterItem>({
      endpoint: posterEndpoint,
      queries: {
        orders: '-eventDate,-createdAt',
        limit: 50,
      },
    }),
  ]);

  if (siteResult.status === 'rejected') {
    console.warn('[microCMS] Could not fetch "site" endpoint, using fallback:', siteResult.reason);
  }
  if (eventsResult.status === 'rejected') {
    console.warn(
      `[microCMS] Could not fetch "${eventsEndpoint}" endpoint, using fallback:`,
      eventsResult.reason,
    );
  }
  if (musicResult.status === 'rejected') {
    console.warn(
      `[microCMS] Could not fetch "${musicEndpoint}" endpoint, using fallback:`,
      musicResult.reason,
    );
  }
  if (posterResult.status === 'rejected') {
    console.warn(
      `[microCMS] Could not fetch "${posterEndpoint}" endpoint, using fallback:`,
      posterResult.reason,
    );
  }

  const site = siteResult.status === 'fulfilled' ? siteResult.value : FALLBACK_SITE;
  const events = eventsResult.status === 'fulfilled' ? eventsResult.value.contents : FALLBACK_EVENTS;
  const music = musicResult.status === 'fulfilled' ? musicResult.value.contents : FALLBACK_MUSIC;
  const posters = posterResult.status === 'fulfilled' ? posterResult.value.contents : FALLBACK_POSTERS;

  const allRejected =
    siteResult.status === 'rejected' &&
    eventsResult.status === 'rejected' &&
    musicResult.status === 'rejected' &&
    posterResult.status === 'rejected';

  return {
    site,
    events,
    music,
    posters,
    isUsingFallback: allRejected,
  };
}

/**
 * Optimizes microCMS image URLs using imgix query parameters (WebP + width).
 * Local placeholder SVGs are returned untouched.
 */
export function optimizeMicroCMSImage(url: string, width: number, quality = 80): string {
  if (!url.includes('images.microcms-assets.io')) {
    return url;
  }
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}w=${width}&q=${quality}&fm=webp`;
}
