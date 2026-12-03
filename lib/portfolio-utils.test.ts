import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_MEDIA_GALLERY, INITIAL_PROJECTS } from '../data/initialData';
import { addLocalMedia, deleteLocalMedia, updateLocalMedia } from './local-store';
import {
  filterMediaByType,
  filterProjectsByCategory,
  getCategoryCounts,
  parseVideoEmbed,
  sanitizeMediaUrl,
  validateMediaInput,
  validateProfileInput,
  validateProjectInput,
} from './portfolio-utils';

test('filterProjectsByCategory returns all projects for "all" and narrows per category', () => {
  const all = filterProjectsByCategory(INITIAL_PROJECTS, 'all');
  assert.equal(all.length, INITIAL_PROJECTS.length);

  const religious = filterProjectsByCategory(INITIAL_PROJECTS, 'religious');
  assert.equal(religious.length, 2);
  assert.ok(religious.every((p) => p.category === 'religious'));

  const education = filterProjectsByCategory(INITIAL_PROJECTS, 'education');
  assert.equal(education.length, 7);

  const water = filterProjectsByCategory(INITIAL_PROJECTS, 'water');
  assert.equal(water.length, 4);

  const welfare = filterProjectsByCategory(INITIAL_PROJECTS, 'welfare');
  assert.equal(welfare.length, 5);

  const institutions = filterProjectsByCategory(INITIAL_PROJECTS, 'institutions');
  assert.equal(institutions.length, 4);
});

test('getCategoryCounts totals match INITIAL_PROJECTS', () => {
  const counts = getCategoryCounts(INITIAL_PROJECTS);
  assert.equal(counts.all, 22);
  assert.equal(
    counts.religious +
      counts.education +
      counts.water +
      counts.welfare +
      counts.institutions,
    counts.all
  );
});

test('filterMediaByType filters photos and videos accurately', () => {
  const photos = filterMediaByType(INITIAL_MEDIA_GALLERY, 'photo');
  const videos = filterMediaByType(INITIAL_MEDIA_GALLERY, 'video');
  assert.equal(photos.length + videos.length, INITIAL_MEDIA_GALLERY.length);
  assert.ok(photos.every((m) => m.media_type === 'photo'));
  assert.ok(videos.every((m) => m.media_type === 'video'));
});

test('sanitizeMediaUrl blocks XSS and traversal URLs while permitting safe paths', () => {
  assert.equal(sanitizeMediaUrl('/images/haji-profile.jpg'), '/images/haji-profile.jpg');
  assert.equal(
    sanitizeMediaUrl('https://example.supabase.co/storage/v1/object/public/portfolio-media/a.jpg'),
    'https://example.supabase.co/storage/v1/object/public/portfolio-media/a.jpg'
  );
  assert.equal(sanitizeMediaUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeMediaUrl('data:text/html,<script>alert(1)</script>'), null);
  assert.equal(sanitizeMediaUrl('//evil.example.com/a.jpg'), null);
  assert.equal(sanitizeMediaUrl('/images/../secret.txt'), null);
  assert.equal(sanitizeMediaUrl('   '), null);
});

test('parseVideoEmbed supports YouTube watch/short/embed and direct MP4 URLs', () => {
  const ytWatch = parseVideoEmbed('https://www.youtube.com/watch?v=aqz-KE-bpKQ');
  assert.equal(ytWatch.kind, 'youtube');
  assert.equal(ytWatch.embedUrl, 'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ?rel=0');

  const ytShort = parseVideoEmbed('https://youtu.be/aqz-KE-bpKQ');
  assert.equal(ytShort.kind, 'youtube');
  assert.equal(ytShort.youtubeId, 'aqz-KE-bpKQ');

  const mp4 = parseVideoEmbed('https://cdn.example.com/videos/dijkot-report.mp4');
  assert.equal(mp4.kind, 'mp4');
  assert.equal(mp4.embedUrl, 'https://cdn.example.com/videos/dijkot-report.mp4');

  const invalid = parseVideoEmbed('javascript:alert(1)');
  assert.equal(invalid.kind, 'invalid');
});

test('validateProjectInput rejects empty fields and accepts valid Urdu projects', () => {
  const bad = validateProjectInput({ title: '', description: '', category: 'water' });
  assert.equal(bad.ok, false);

  const badCat = validateProjectInput({
    title: 'نیا سولر پراجیکٹ',
    description: 'تفصیل یہاں درج ہے',
    category: 'unknown',
  });
  assert.equal(badCat.ok, false);

  const good = validateProjectInput({
    title: 'نیا واٹر فلٹریشن پلانٹ',
    description: 'ڈجکوٹ کے ملحقہ گاؤں میں صاف پانی کا جدید پلانٹ۔',
    category: 'water',
    location: 'ڈجکوٹ',
  });
  assert.equal(good.ok, true);
  assert.equal(good.data?.category, 'water');
});

test('validateMediaInput and validateProfileInput enforce required fields and safe URLs', () => {
  const badVideo = validateMediaInput({
    title: 'ویڈیو',
    media_type: 'video',
    media_url: 'https://example.com/not-a-video',
    category: 'water',
  });
  assert.equal(badVideo.ok, false);

  const goodPhoto = validateMediaInput({
    title: 'مسجد افتتاح',
    caption: 'تھانہ ڈجکوٹ',
    media_type: 'photo',
    media_url: '/images/mosque-dijkot.jpg',
    category: 'religious',
  });
  assert.equal(goodPhoto.ok, true);

  const badProfile = validateProfileInput({
    full_name: 'حاجی افتخار حسین باؤ',
    subtitle: 'ڈائریکٹر',
    bio_body: 'مختصر تفصیل یہاں لکھی گئی ہے۔',
    profile_image_url: 'javascript:alert(1)',
  });
  assert.equal(badProfile.ok, false);
});

test('updateLocalMedia edits title, caption, image, thumbnail, media_type, and category', () => {
  const created = addLocalMedia({
    title: 'پرانا عنوان',
    caption: 'پرانی تفصیل',
    media_type: 'photo',
    media_url: '/images/mosque-dijkot.jpg',
    thumbnail_url: '/images/mosque-dijkot.jpg',
    category: 'religious',
  });

  const updated = updateLocalMedia(created.id, {
    title: 'نیا تبدیل شدہ عنوان',
    caption: 'نئی مکمل تفصیل یہاں درج کی گئی ہے',
    media_type: 'photo',
    media_url: '/images/aspire-college.jpg',
    thumbnail_url: '/images/aspire-college.jpg',
    category: 'education',
  });

  assert.ok(updated);
  assert.equal(updated.id, created.id);
  assert.equal(updated.title, 'نیا تبدیل شدہ عنوان');
  assert.equal(updated.caption, 'نئی مکمل تفصیل یہاں درج کی گئی ہے');
  assert.equal(updated.media_url, '/images/aspire-college.jpg');
  assert.equal(updated.thumbnail_url, '/images/aspire-college.jpg');
  assert.equal(updated.category, 'education');

  assert.equal(updateLocalMedia('non-existent-id', { title: 'Test' }), null);
  assert.equal(deleteLocalMedia(created.id), true);
});
