import type { GalleryItem } from '../types/dataModels';

/**
 * Manim動画の1件
 * 再生するまで動画を読み込まない（preload="none"）
 */
const GalleryCard = ({ item }: { item: GalleryItem }) => {
  const tags = Array.isArray(item.tags) ? item.tags : [];
  return (
    <figure className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      <div className="aspect-video bg-gray-900">
        <video
          src={item.video}
          controls
          preload="none"
          playsInline
          className="h-full w-full object-contain"
          aria-label={item.title}
        >
          お使いのブラウザは動画の再生に対応していません。
        </video>
      </div>
      <figcaption className="p-4">
        <p className="font-semibold text-gray-900">{item.title}</p>
        <p className="mt-1 text-sm text-gray-700">{item.comment}</p>
        {tags.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="キーワード">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </figcaption>
    </figure>
  );
};

export default GalleryCard;
