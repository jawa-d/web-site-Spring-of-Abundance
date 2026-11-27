const clips = [
  { reel: 2, seconds: 18, titles: { ar: 'معاطف طويلة بإطلالتين', en: 'Two Looks in Long Coats' } },
  { reel: 3, seconds: 15, titles: { ar: 'سترة خضراء وبنطال فاتح', en: 'Green Jacket and Light Trousers' } },
  { reel: 4, seconds: 15, titles: { ar: 'إطلالة رسمية بدرجات داكنة', en: 'Formalwear in Dark Tones' } },
  { reel: 5, seconds: 16, titles: { ar: 'معطف رمادي وربطة عنق حمراء', en: 'Gray Coat and Red Tie' } },
];

export const showcaseVideos = clips.map(({ reel, seconds, titles }) => ({
  src: `/videos/reel-${reel}.mp4`,
  poster: `/videos/reel-${reel}.webp`,
  mime: 'video/mp4',
  width: 720,
  height: 1280,
  seconds,
  titles,
}));
