import { publications } from './publications.ts';

interface MediaAsset {
  src: string;
  poster: string;
}

// Keep video assets here; titles, venues, years, links and order come from Publications.
const videos: Record<string, MediaAsset> = {
  yussr: { src: '/videos/papers/ssr.mp4', poster: '/images/media/ssr.webp' },
  hao2026cref: { src: '/videos/papers/cref.mp4', poster: '/images/media/cref.webp' },
  guide: { src: '/videos/papers/guide.mp4', poster: '/images/media/guide.webp' },
  luo2026look: { src: '/videos/papers/lf2wb.mp4', poster: '/images/media/lf2wb.webp' },
  wang2026puma: { src: '/videos/papers/puma.mp4', poster: '/images/media/puma.webp' },
  yu2025start: { src: '/videos/papers/start.mp4', poster: '/images/media/start.webp' },
  li2025move: { src: '/videos/papers/move.mp4', poster: '/images/media/move.webp' },
  wang2024toward: {
    src: '/videos/papers/key-estimation.mp4',
    poster: '/images/media/key-estimation.webp',
  },
  pie: { src: '/videos/papers/pie.mp4', poster: '/images/media/pie.webp' },
};

export const media = publications.flatMap((publication) => {
  const asset = videos[publication.id];
  return asset ? [{ publication, ...asset }] : [];
});
