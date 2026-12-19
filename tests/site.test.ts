import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { churchEvents, mediaVideos, monthlyNews, navigation, pastorVideos, youtubeEmbedUrl } from '../src/config/site';

describe('site pages', () => {
  test('menu holds the six requested pages in order', () => assert.deepEqual(navigation.map(item => item.label.EN), ['Our History', 'Media', 'Become a Partner', 'Our Pastor', 'News', 'Leadership School']));
  test('weekly gatherings keep the supplied days and times', () => assert.deepEqual(churchEvents.slice(0, 2).map(event => [event.title.PT, event.day.PT, event.time]), [['Culto da Família', 'Domingos', '10:00'], ['Culto da Palavra', 'Quartas-feiras', '20:00']]));
  test('monthly gatherings keep the supplied recurrence without invented times', () => assert.deepEqual(churchEvents.slice(2).map(event => [event.title.PT, event.day.PT, event.time]), [['Ceia do Senhor', 'Primeiro domingo do mês', undefined], ['Culto Evangelístico', 'Segundo domingo do mês', undefined], ['Consagração e escola de líderes', 'Primeiro sábado do mês', undefined]]));
  test('Portuguese media page shows the six requested videos in order', () => assert.deepEqual(mediaVideos.PT.map(youtubeEmbedUrl), [
    'https://www.youtube.com/embed/NzOTx8RiZUQ',
    'https://www.youtube.com/embed/_0pI_ZyaWxI',
    'https://www.youtube.com/embed/miN8gHout8o',
    'https://www.youtube.com/embed/3lBID7awCNE',
    'https://www.youtube.com/embed/OIXo2cslwkY',
    'https://www.youtube.com/embed/RElbWlL3X5U',
  ]));
  test('English media page keeps its first video and adds the five requested videos', () => assert.deepEqual(mediaVideos.EN.map(youtubeEmbedUrl), [
    'https://www.youtube.com/embed/HsdcqlBABCU',
    'https://www.youtube.com/embed/BCIfPITbPfc',
    'https://www.youtube.com/embed/sAzkZSMpetQ',
    'https://www.youtube.com/embed/kP3zyv6SYag',
    'https://www.youtube.com/embed/Ye8peYNtxMg',
    'https://www.youtube.com/embed/c8RLVx0MkIM',
  ]));
  test('pastor page keeps three videos per language in separate lists', () => { assert.equal(pastorVideos.PT.length, 3); assert.equal(pastorVideos.EN.length, 3); assert.notEqual(pastorVideos.PT, pastorVideos.EN); });
  test('news page has four monthly sections', () => assert.equal(monthlyNews.length, 4));
  test('YouTube links and IDs become embed URLs', () => {
    for (const input of ['https://youtu.be/HsdcqlBABCU', 'https://www.youtube.com/watch?v=HsdcqlBABCU&t=10s', 'https://www.youtube.com/embed/HsdcqlBABCU', 'HsdcqlBABCU']) assert.equal(youtubeEmbedUrl(input), 'https://www.youtube.com/embed/HsdcqlBABCU');
  });
  test('an empty or foreign link is not embedded', () => { assert.equal(youtubeEmbedUrl(''), ''); assert.equal(youtubeEmbedUrl('https://example.com/video'), ''); });
});
