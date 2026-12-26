import { useEffect, useRef, useState } from "react";
import { useLandingText } from "./language";

const source = "/landing/assets/video/ms1-film.mp4";

export default function Film() {
  const { t } = useLandingText();
  const video = useRef<HTMLVideoElement>(null);
  const fallback = useRef<string | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(
    () => () => {
      if (fallback.current) URL.revokeObjectURL(fallback.current);
    },
    [],
  );

  function play() {
    const film = video.current!;
    setPlaying(true);
    film.controls = true;
    film.focus();
    film.play().catch(() => {
      if (!film.error) setPlaying(false);
    });
  }

  // Some mobile browsers need the complete file if byte ranges aren't available.
  async function loadWholeFilm() {
    if (fallback.current) return setPlaying(false);
    try {
      const response = await fetch(source);
      if (!response.ok) throw new Error(response.statusText);
      const blob = await response.blob();
      if (!video.current) return;
      fallback.current = URL.createObjectURL(blob);
      video.current.src = fallback.current;
      await video.current.play();
    } catch {
      setPlaying(false);
    }
  }

  return (
    <figure className="film" id="film">
      <div>
        <video
          ref={video}
          src={source}
          poster="/landing/assets/video/ms1-film.jpg"
          width="1280"
          height="720"
          preload="none"
          controls={playing}
          playsInline
          onEnded={() => setPlaying(false)}
          onError={loadWholeFilm}
          aria-label={t(
            "Film of the MS1 workshop: technicians servicing reefer units and building insulated truck boxes.",
          )}
        />
        <button type="button" hidden={playing} onClick={play}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
          <span>{t("Watch our film")}</span>
        </button>
      </div>
      <figcaption>{t("1 minute 19 seconds, with sound.")}</figcaption>
    </figure>
  );
}
