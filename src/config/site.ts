import type { Language } from '@/components/year-end/Money';

type Text = Record<Language, string>;

// Menu order is the owner's; every path needs a matching <Route> in src/App.tsx.
export const navigation: { path: string; label: Text }[] = [
  { path: '/who-we-are', label: { PT: 'Quem Somos', EN: 'Who We Are' } },
  { path: '/media', label: { PT: 'Mídia', EN: 'Media' } },
  { path: '/partner', label: { PT: 'Seja um Parceiro', EN: 'Become a Partner' } },
  { path: '/our-pastor', label: { PT: 'Nosso Pastor', EN: 'Our Pastor' } },
  { path: '/news', label: { PT: 'Notícias e Revista', EN: 'News & Magazine' } },
  { path: '/leadership-school', label: { PT: 'Escola de Liderança', EN: 'Leadership School' } },
];

// Paste a YouTube link or video ID in a slot; an empty slot shows "coming soon".
export const mediaVideos: Record<Language, string[]> = {
  PT: ['https://youtu.be/HsdcqlBABCU', '', '', '', '', ''],
  EN: ['https://youtu.be/HsdcqlBABCU', '', '', '', '', ''],
};

// Portuguese and English use different videos on the pastor's page.
export const pastorVideos: Record<Language, string[]> = {
  PT: ['', '', ''],
  EN: ['', '', ''],
};

export const pastor = {
  name: 'Bishop Eneas Francisco',
  photoUrl: '',
  biography: { PT: [] as string[], EN: [] as string[] },
};

export const magazine = { title: 'Legacy Ministry Magazine', url: '' };

export type NewsItem = { month: Text; title: Text; text: Text };
// Four monthly sections; null keeps the space open until the news is supplied.
export const monthlyNews: (NewsItem | null)[] = [null, null, null, null];

export const churchStory: Record<Language, string[]> = {
  PT: [
    'A Mount Calvary é mais que um prédio. É um lugar onde pessoas encontram Jesus, famílias são fortalecidas, líderes são capacitados e gerações são preparadas para causar um impacto maior para o Reino de Deus.',
    'Sob a liderança do Bishop Eneas Francisco e da Missionária Evangelista Vand Pires, estamos construindo um futuro firmado na fé, no serviço e no propósito.',
  ],
  EN: [
    'Mount Calvary is more than a building. It is a place where people encounter Jesus, families are strengthened, leaders are equipped, and generations are prepared to make a greater impact for the Kingdom of God.',
    'Under the leadership of Bishop Eneas Francisco and Missionary Evangelist Vand Pires, we are building a future rooted in faith, service, and purpose.',
  ],
};

export const leadershipSchool = {
  name: 'Mount Calvary School of Leadership',
  photoUrls: ['', '', ''],
  methodology: { PT: [] as { title: string; text: string }[], EN: [] as { title: string; text: string }[] },
};

/** Turns a YouTube link (watch, youtu.be, shorts, embed) or bare ID into an embed URL; '' when it is not one. */
export function youtubeEmbedUrl(input: string) {
  const value = input.trim();
  const id = /^[\w-]{11}$/.test(value)
    ? value
    : value.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/)?.[1];
  return id ? `https://www.youtube.com/embed/${id}` : '';
}
