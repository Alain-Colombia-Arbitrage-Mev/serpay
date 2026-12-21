'use client';

import { useEffect, useRef, useState } from 'react';

const SPEEDS = [1, 1.25, 1.5, 2, 0.75];
const fmt = (s) => {
  if (!Number.isFinite(s) || s < 0) return '0:00';
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${m}:${String(r).padStart(2, '0')}`;
};

function Icon({ name }) {
  const paths = {
    play: 'M8 5v14l11-7z',
    pause: 'M6 5h4v14H6zM14 5h4v14h-4z',
    volume: 'M3 9v6h4l5 4V5L7 9H3zM16 8a5 5 0 0 1 0 8',
    muted: 'M3 9v6h4l5 4V5L7 9H3zM16 9l5 6M21 9l-5 6',
    full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
    pip: 'M3 5h18v14H3zM12 12h7v5h-7z',
    download: 'M12 3v12m0 0 4-4m-4 4-4-4M5 21h14',
  };
  return (
    <svg viewBox="0 0 24 24" fill={name === 'play' || name === 'pause' ? 'currentColor' : 'none'} stroke={name === 'play' || name === 'pause' ? 'none' : 'currentColor'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}

export default function VideoPlayer({ src, poster, title = 'Vídeo de SER ESPECIAL', download = true }) {
  const ref = useRef(null);
  const wrap = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [ready, setReady] = useState(false);
  const [started, setStarted] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [error, setError] = useState(false);
  const [pipSupported, setPipSupported] = useState(false);
  const hideTimer = useRef(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const onMeta = () => { setDuration(v.duration || 0); setReady(true); };
    const onTime = () => setTime(v.currentTime || 0);
    const onPlay = () => { setPlaying(true); setStarted(true); };
    const onPause = () => { setPlaying(false); setShowControls(true); };
    const onEnd = () => { setPlaying(false); setShowControls(true); };
    const onError = () => setError(true);
    v.addEventListener('loadedmetadata', onMeta);
    v.addEventListener('timeupdate', onTime);
    v.addEventListener('play', onPlay);
    v.addEventListener('pause', onPause);
    v.addEventListener('ended', onEnd);
    v.addEventListener('error', onError);
    return () => {
      v.removeEventListener('loadedmetadata', onMeta);
      v.removeEventListener('timeupdate', onTime);
      v.removeEventListener('play', onPlay);
      v.removeEventListener('pause', onPause);
      v.removeEventListener('ended', onEnd);
      v.removeEventListener('error', onError);
    };
  }, []);

  useEffect(() => {
    setPipSupported(typeof document !== 'undefined' && 'pictureInPictureEnabled' in document && document.pictureInPictureEnabled);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.volume = volume;
    v.muted = muted;
  }, [volume, muted]);

  useEffect(() => {
    const v = ref.current;
    if (v) v.playbackRate = speed;
  }, [speed]);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => setError(true));
    else v.pause();
  }

  function seek(v) {
    const el = ref.current;
    if (!el || !duration) return;
    el.currentTime = (Number(v) / 1000) * duration;
    setTime(el.currentTime);
  }

  function nudge(sec) {
    const el = ref.current;
    if (!el) return;
    el.currentTime = Math.max(0, Math.min(duration, el.currentTime + sec));
    setShowControls(true);
  }

  function scheduleHide() {
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => {
      if (!ref.current || ref.current.paused) return;
      setShowControls(false);
    }, 2600);
  }

  function onMouseMove() {
    setShowControls(true);
    scheduleHide();
  }

  function fullscreen() {
    const el = wrap.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen?.();
    else el.requestFullscreen?.().catch(() => {});
  }

  async function pip() {
    const v = ref.current;
    if (!v) return;
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture();
      else await v.requestPictureInPicture();
    } catch {}
  }

  function onKey(e) {
    const k = e.key.toLowerCase();
    if ([' ', 'k'].includes(k)) { e.preventDefault(); toggle(); }
    else if (k === 'arrowright') { e.preventDefault(); nudge(5); }
    else if (k === 'arrowleft') { e.preventDefault(); nudge(-5); }
    else if (k === 'm') { e.preventDefault(); setMuted((m) => !m); }
    else if (k === 'f') { e.preventDefault(); fullscreen(); }
  }

  return (
    <div
      ref={wrap}
      className="vp group relative mx-auto w-full max-w-[340px] overflow-hidden rounded-[22px] bg-[#0b2023] shadow-[0_30px_80px_-40px_rgba(16,61,64,.9)] outline-none focus-visible:ring-2 focus-visible:ring-[#ccf36b]"
      tabIndex={0}
      onKeyDown={onKey}
      onMouseMove={onMouseMove}
      onMouseLeave={() => { if (playing) setShowControls(false); }}
      aria-label={title}
    >
      <div className="relative aspect-[480/848] w-full">
        {poster && !started && (
          <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
        )}
        <video
          ref={ref}
          src={src}
          poster={poster}
          playsInline
          preload="metadata"
          className={`absolute inset-0 h-full w-full object-cover ${started ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          onClick={toggle}
          onDoubleClick={fullscreen}
        />

        {!started && (
          <button
            type="button"
            onClick={toggle}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0b2023]/25 transition hover:bg-[#0b2023]/40"
            aria-label="Reproducir vídeo"
          >
            <span className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-[#ccf36b] text-[#103d40] shadow-[0_18px_40px_-12px_rgba(0,0,0,.55)] transition group-hover:scale-105">
              <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-8 w-8" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
            </span>
            <span className="rounded-full bg-[#0b2023]/70 px-3 py-1 text-[12px] font-semibold text-white backdrop-blur">Reproducir{duration ? ` · ${fmt(duration)}` : ''}</span>
          </button>
        )}

        {!ready && !error && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <span className="h-8 w-8 animate-spin rounded-full border-2 border-white/30 border-t-[#ccf36b]" />
          </div>
        )}

        {error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#0b2023] p-6 text-center text-white">
            <p className="text-[13px] font-semibold">No pudimos cargar el vídeo.</p>
            <a href={src} target="_blank" rel="noopener" className="text-[12px] font-semibold text-[#ccf36b] underline">Abrir el vídeo en una pestaña</a>
          </div>
        )}

        <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b2023]/95 via-[#0b2023]/60 to-transparent px-3 pb-3 pt-10 transition-opacity duration-200 ${showControls || !playing ? 'opacity-100' : 'opacity-0'}`}>
          <input
            type="range"
            min="0"
            max="1000"
            value={duration ? Math.round((time / duration) * 1000) : 0}
            onChange={(e) => seek(e.target.value)}
            className="vp-range w-full"
            aria-label="Progreso del vídeo"
          />
          <div className="mt-1.5 flex items-center justify-between gap-1 text-white">
            <div className="flex items-center gap-1">
              <button type="button" onClick={toggle} className="vp-btn" aria-label={playing ? 'Pausar' : 'Reproducir'}>
                <Icon name={playing ? 'pause' : 'play'} />
              </button>
              <button type="button" onClick={() => setMuted((m) => !m)} className="vp-btn" aria-label={muted ? 'Activar sonido' : 'Silenciar'}>
                <Icon name={muted ? 'muted' : 'volume'} />
              </button>
              <input
                type="range" min="0" max="100" value={Math.round((muted ? 0 : volume) * 100)}
                onChange={(e) => { setVolume(Number(e.target.value) / 100); setMuted(Number(e.target.value) === 0); }}
                className="vp-range hidden w-16 sm:block" aria-label="Volumen"
              />
              <span className="ml-1 whitespace-nowrap text-[11px] tabular-nums text-white/85">{fmt(time)} / {fmt(duration)}</span>
            </div>
            <div className="flex items-center gap-0.5">
              <button type="button" onClick={() => setSpeed((s) => SPEEDS[(SPEEDS.indexOf(s) + 1) % SPEEDS.length])} className="vp-btn text-[11px] font-bold" aria-label="Velocidad de reproducción">{speed}×</button>
              {pipSupported && (
                <button type="button" onClick={pip} className="vp-btn" aria-label="Pantalla en pantalla" title="Pantalla en pantalla"><Icon name="pip" /></button>
              )}
              {download && (
                <a href={src} download className="vp-btn" aria-label="Descargar vídeo" title="Descargar"><Icon name="download" /></a>
              )}
              <button type="button" onClick={fullscreen} className="vp-btn" aria-label="Pantalla completa" title="Pantalla completa"><Icon name="full" /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
