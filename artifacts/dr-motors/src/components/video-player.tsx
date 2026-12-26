import { useState } from 'react';
import { Play } from 'lucide-react';
import type { CatalogModel } from '@/lib/catalog';

// Player limpo: só thumbnail + botão de play. O iframe do YouTube
// (youtube-nocookie) só carrega depois do clique, com autoplay.
export function VideoPlayer({ model }: { model: CatalogModel }) {
  const [playing, setPlaying] = useState(false);
  if (model.youtubeId) {
    const id = model.youtubeId;
    return (
      <div className="video-player" id="video">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title={`Vídeo de ${model.name}`}
            allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" className="video-thumb" onClick={() => setPlaying(true)}
            aria-label={`Assistir ao vídeo de ${model.name}`}>
            <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt=""
              loading="lazy" decoding="async" referrerPolicy="no-referrer" />
            <span className="video-play"><Play size={30} fill="currentColor" /></span>
            <span className="video-label">Assistir ao vídeo</span>
          </button>
        )}
      </div>
    );
  }
  if (model.video) {
    return (
      <div className="video-player" id="video">
        <video src={model.video} poster={model.poster} controls preload="none"
          playsInline aria-label={`Vídeo de ${model.name}`} />
      </div>
    );
  }
  return null;
}
