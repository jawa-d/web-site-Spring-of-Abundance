import { VideoCarousel } from './video-carousel';
import { Reveal } from '@/components/ui/reveal';
import { showcaseVideos } from '@/lib/showcase-videos';
import type { Locale } from '@/lib/site';

const copy = {
  ar: {
    title: 'معرض الفيديوهات', label: 'تجارة الملابس',
    intro: 'شاهد إطلالات الملابس الرجالية وتفاصيل القطع في مجموعة من المقاطع القصيرة.',
    featured: 'الفيديو المميز', more: 'مقاطع أخرى', play: 'عرض الفيديو',
    previous: 'المقطع السابق', next: 'المقطع التالي', close: 'إغلاق',
    speed: 'سرعة التشغيل', fullscreen: 'ملء الشاشة', unavailable: 'تعذّر تشغيل الفيديو.',
  },
  en: {
    title: 'Video Showcase', label: 'Apparel Trading',
    intro: 'See menswear looks in motion and take a closer look at the garments in these short videos.',
    featured: 'Featured video', more: 'More videos', play: 'Open video',
    previous: 'Previous video', next: 'Next video', close: 'Close',
    speed: 'Playback speed', fullscreen: 'Fullscreen', unavailable: 'The video could not be played.',
  },
};

export function VideoShowcase({ locale }: { locale: Locale }) {
  const labels = copy[locale];
  const videos = showcaseVideos.map(({ titles, ...video }) => ({ ...video, title: titles[locale] }));
  return <section id="videos" className="section video-showcase" aria-labelledby="videos-title">
    <div className="wrap">
      <Reveal className="video-heading">
        <div><p className="eyebrow">{labels.label}</p><h2 id="videos-title">{labels.title}</h2></div>
        <p>{labels.intro}</p>
      </Reveal>
      <VideoCarousel videos={videos} labels={labels} rtl={locale === 'ar'} />
    </div>
  </section>;
}
