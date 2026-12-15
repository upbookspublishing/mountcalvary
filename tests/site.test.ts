import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { mediaVideos, monthlyNews, navigation, pastorVideos, youtubeEmbedUrl } from '../src/config/site';

describe('site pages', () => {
  test('menu holds the six requested pages in order', () => assert.deepEqual(navigation.map(item => item.label.EN), ['Who We Are', 'Media', 'Become a Partner', 'Our Pastor', 'News & Magazine', 'Leadership School']));
  test('media page has at least six video spaces per language', () => { assert.ok(mediaVideos.PT.length >= 6); assert.ok(mediaVideos.EN.length >= 6); });
  test('pastor page keeps three videos per language in separate lists', () => { assert.equal(pastorVideos.PT.length, 3); assert.equal(pastorVideos.EN.length, 3); assert.notEqual(pastorVideos.PT, pastorVideos.EN); });
  test('news page has four monthly sections', () => assert.equal(monthlyNews.length, 4));
  test('YouTube links and IDs become embed URLs', () => {
    for (const input of ['https://youtu.be/HsdcqlBABCU', 'https://www.youtube.com/watch?v=HsdcqlBABCU&t=10s', 'https://www.youtube.com/embed/HsdcqlBABCU', 'HsdcqlBABCU']) assert.equal(youtubeEmbedUrl(input), 'https://www.youtube.com/embed/HsdcqlBABCU');
  });
  test('an empty or foreign link is not embedded', () => { assert.equal(youtubeEmbedUrl(''), ''); assert.equal(youtubeEmbedUrl('https://example.com/video'), ''); });
});
