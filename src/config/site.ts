import type { Language } from '@/components/year-end/Money';
import alexandrePhoto from '@/assets/church-founder-alexandre.jpg.asset.json';
import deePhoto from '@/assets/missionary-dee-mariano.jpg.asset.json';
import congregationPhoto from '@/assets/church-story-congregation.jpg.asset.json';
import musiciansPhoto from '@/assets/church-story-musicians.jpg.asset.json';

import welcomePhoto0 from '@/assets/welcome-church-vision.png.asset.json';
import welcomePhoto1 from '@/assets/welcome-auditorium.jpg.asset.json';
import welcomePhoto2 from '@/assets/welcome-ministry-moments.jpeg.asset.json';
import welcomePhoto3 from '@/assets/welcome-woman-speaking.jpeg.asset.json';
import welcomePhoto4 from '@/assets/welcome-congregation.jpeg.asset.json';
import welcomePhoto5 from '@/assets/welcome-community-moments.jpg.asset.json';
import welcomePhoto6 from '@/assets/welcome-worship-team.jpeg.asset.json';
import welcomePhoto7 from '@/assets/welcome-preaching.jpeg.asset.json';
import welcomePhoto8 from '@/assets/welcome-praise-moments.jpeg.asset.json';
import welcomePhoto9 from '@/assets/welcome-congregation-praise.jpeg.asset.json';

type Text = Record<Language, string>;

// Menu order is the owner's; every path needs a matching <Route> in src/App.tsx.
export const navigation: { path: string; label: Text }[] = [
  { path: '/our-history', label: { PT: 'Nossa História', EN: 'Our History' } },
  { path: '/media', label: { PT: 'Mídia', EN: 'Media' } },
  { path: '/partner', label: { PT: 'Seja um Parceiro', EN: 'Become a Partner' } },
  { path: '/our-pastor', label: { PT: 'Nosso Pastor', EN: 'Our Pastor' } },
  { path: '/news', label: { PT: 'Notícias', EN: 'News' } },
  { path: '/leadership-school', label: { PT: 'Escola de Liderança', EN: 'Leadership School' } },
];

// Paste a YouTube link or video ID in a slot; an empty slot shows "coming soon".
export const mediaVideos: Record<Language, string[]> = {
  PT: [
    'https://www.youtube.com/watch?v=NzOTx8RiZUQ',
    'https://www.youtube.com/watch?v=_0pI_ZyaWxI',
    'https://www.youtube.com/watch?v=miN8gHout8o',
    'https://www.youtube.com/watch?v=3lBID7awCNE',
    'https://www.youtube.com/watch?v=OIXo2cslwkY',
    'https://www.youtube.com/watch?v=RElbWlL3X5U',
  ],
  EN: [
    'https://youtu.be/HsdcqlBABCU',
    'https://www.youtube.com/watch?v=BCIfPITbPfc&t=1829s',
    'https://youtu.be/sAzkZSMpetQ',
    'https://www.youtube.com/watch?v=kP3zyv6SYag',
    'https://www.youtube.com/watch?v=Ye8peYNtxMg',
    'https://www.youtube.com/watch?v=c8RLVx0MkIM',
  ],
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
  "PT": [
    "A história da COGIC Monte Calvário começou em 2015, a partir de uma visão do Bispo Ivo Mariano de estabelecer uma igreja da Church of God in Christ na região de São Mateus, zona leste de São Paulo. Para realizar essa missão, seu filho, Pastor Alexandre Mariano, assumiu o desafio de plantar e pastorear a igreja.",
    "Antes de dedicar-se ao ministério pastoral, Alexandre construiu uma carreira na música como guitarrista profissional, trabalhando com artistas como Paulo César Baruk e participando de projetos de projeção internacional, incluindo uma indicação ao Latin Grammy. Atendendo ao chamado ministerial, deixou a carreira musical para dedicar-se integralmente à obra de Deus. Ao lado de sua esposa, Missionária Dee Mariano, e de seus filhos, Isabella e João Alexandre, estabeleceu os fundamentos da COGIC Monte Calvário.",
    "Em março de 2021, a igreja enfrentou um momento de profunda tristeza com o falecimento inesperado de seu fundador, aos 45 anos, durante a pandemia. Sua partida marcou uma transição importante na história da comunidade.",
    "Em 9 de maio de 2021, o Superintendente Eneas Francisco assumiu oficialmente a liderança pastoral da COGIC Monte Calvário, em um culto de posse ministrado pelo Bispo Ivo Mariano. Amigo de Alexandre desde os 13 anos, Eneas recebeu a responsabilidade de dar continuidade à obra, preservar seu legado e conduzir a igreja em uma nova etapa de crescimento.",
    "Desde então, a igreja tem trabalhado no fortalecimento de seus ministérios, na formação de líderes, no discipulado e na ampliação de sua atuação. Entre as iniciativas está a Escola de Liderança Monte Calvário, fundamentada no Método 3:13, além de projetos de ensino, comunicação e desenvolvimento comunitário.",
    "Em março de 2025, iniciou-se o processo de aquisição de um novo templo, cujo contrato foi assinado em agosto daquele ano. A conquista representa um importante passo na expansão da igreja. O imóvel, localizado em São Mateus, conta com 11 salas, 16 banheiros, cozinha industrial, batistério, elevador e capacidade aproximada para 500 pessoas, oferecendo novas possibilidades para o desenvolvimento das atividades ministeriais e de atendimento à comunidade.",
    "Hoje, a COGIC Monte Calvário segue sua missão de anunciar o Evangelho, formar discípulos, fortalecer famílias e preparar novas gerações. Sua história reúne o legado de seu fundador, a continuidade de uma visão e o compromisso de construir um futuro de fé, serviço e transformação."
  ],
  "EN": [
    "The story of Mount Calvary COGIC began in 2015 with Bishop Ivo Mariano’s vision to establish a Church of God in Christ congregation in São Mateus, on the east side of São Paulo. To fulfill this mission, his son, Pastor Alexandre Mariano, took on the challenge of planting and pastoring the church.",
    "Before dedicating himself to pastoral ministry, Alexandre built a career in music as a professional guitarist, working with artists such as Paulo César Baruk and taking part in internationally recognized projects, including a Latin Grammy nomination. Answering the call to ministry, he left his music career to devote himself fully to God’s work. Alongside his wife, Missionary Dee Mariano, and their children, Isabella and João Alexandre, he laid the foundations of Mount Calvary COGIC.",
    "In March 2021, the church experienced a time of profound sorrow with the unexpected passing of its founder at the age of 45 during the pandemic. His passing marked an important transition in the life of the congregation.",
    "On May 9, 2021, Superintendent Eneas Francisco officially assumed the pastoral leadership of Mount Calvary COGIC in an installation service led by Bishop Ivo Mariano. A friend of Alexandre since the age of 13, Eneas was entrusted with continuing the work, preserving his legacy, and guiding the church into a new season of growth.",
    "Since then, the church has worked to strengthen its ministries, develop leaders, deepen discipleship, and expand its reach. Its initiatives include the Mount Calvary School of Leadership, founded on the 3:13 Method, as well as projects in teaching, communication, and community development.",
    "In March 2025, the process of acquiring a new church building began, with the purchase agreement signed in August of that year. This milestone represents an important step in the church’s expansion. Located in São Mateus, the property has 11 rooms, 16 restrooms, a commercial kitchen, a baptistry, an elevator, and seating for approximately 500 people, opening new possibilities for ministry activities and service to the community.",
    "Today, Mount Calvary COGIC continues its mission to proclaim the Gospel, make disciples, strengthen families, and prepare new generations. Its story brings together its founder’s legacy, the continuation of a vision, and a commitment to building a future of faith, service, and transformation."
  ]
};

export const churchStoryHeading: Text = { PT: 'Nossa história, nossa fé, nosso legado', EN: 'Our story, our faith, our legacy' };
export const churchStoryClosing: Text = {
  PT: 'COGIC Monte Calvário — Uma história de fé, um legado de gerações e uma missão que continua.',
  EN: 'Mount Calvary COGIC — A story of faith, a legacy across generations, and a mission that continues.',
};

// Absolute Lovable URLs keep these owner-supplied photographs available on Netlify too.
export const churchStoryPhotos: { src: string; caption: Text }[] = [
  { src: new URL(alexandrePhoto.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Pastor Alexandre Mariano', EN: 'Pastor Alexandre Mariano' } },
  { src: new URL(deePhoto.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Missionária Dee Mariano', EN: 'Missionary Dee Mariano' } },
  { src: new URL(congregationPhoto.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Nossa comunidade em adoração', EN: 'Our congregation in worship' } },
  { src: new URL(musiciansPhoto.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Músicos da igreja', EN: 'Church musicians' } },
];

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

export const homePhotos: { src: string; caption: Text }[] = [
  { src: new URL(welcomePhoto0.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Monte Calvário: um milagre em movimento', EN: 'Mount Calvary: a miracle in motion' } },
  { src: new URL(welcomePhoto1.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Nossa comunidade reunida', EN: 'Our community gathered together' } },
  { src: new URL(welcomePhoto2.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Momentos do ministério', EN: 'Ministry moments' } },
  { src: new URL(welcomePhoto3.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Uma mensagem de fé', EN: 'A message of faith' } },
  { src: new URL(welcomePhoto4.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Juntos em comunhão', EN: 'Together in fellowship' } },
  { src: new URL(welcomePhoto5.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Vida em comunidade', EN: 'Life in community' } },
  { src: new URL(welcomePhoto6.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Nossa equipe de louvor', EN: 'Our worship team' } },
  { src: new URL(welcomePhoto7.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'A Palavra compartilhada', EN: 'Sharing the Word' } },
  { src: new URL(welcomePhoto8.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Momentos de adoração', EN: 'Moments of worship' } },
  { src: new URL(welcomePhoto9.url, 'https://mountcalvary.lovable.app').href, caption: { PT: 'Nossa comunidade em louvor', EN: 'Our community in praise' } },
 ];

export type ChurchEvent = { title: Text; day: Text; time?: string; location?: Text };
// Only publish actual schedule details supplied by the church.
export const churchEvents: ChurchEvent[] = [
  { title: { PT: 'Culto da Família', EN: 'Family Worship Service' }, day: { PT: 'Domingos', EN: 'Sundays' }, time: '10:00' },
  { title: { PT: 'Culto da Palavra', EN: 'Word Service' }, day: { PT: 'Quartas-feiras', EN: 'Wednesdays' }, time: '20:00' },
  { title: { PT: 'Ceia do Senhor', EN: 'The Lord’s Supper' }, day: { PT: 'Primeiro domingo do mês', EN: 'First Sunday of the month' } },
  { title: { PT: 'Culto Evangelístico', EN: 'Evangelistic Service' }, day: { PT: 'Segundo domingo do mês', EN: 'Second Sunday of the month' } },
  { title: { PT: 'Consagração e escola de líderes', EN: 'Consecration and Leadership School' }, day: { PT: 'Primeiro sábado do mês', EN: 'First Saturday of the month' } },
];
