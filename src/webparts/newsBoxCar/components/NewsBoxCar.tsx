import React, { useEffect, useRef, useState } from "react";
import styles from "./NewsBoxCar.module.scss";
import img1 from "../assets/imgs/slide1.png";
import img2 from "../assets/imgs/slide2.jpg";

const NewsBoxCar: React.FC = () => {
  console.log(img1);
  const [images] = useState<string[]>([img1, img2]);
  const [index, setIndex] = useState<number>(0);
  const [autoPlay, setAutoPlay] = useState<boolean>(true);
  const [intervalMs, setIntervalMs] = useState<number>(10000);
  const [showDots, setShowDots] = useState<boolean>(true);
  const [pauseOnHover] = useState<boolean>(true);

  const timerRef = useRef<number | null>(null);
  const isHoveringRef = useRef<boolean>(false);
  const isVisible = process.env.NODE_ENV === "development";

  // autoplay com limpeza correta
  useEffect(() => {
    if (!autoPlay || images.length <= 1) return;

    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }

    timerRef.current = window.setInterval(() => {
      if (!isHoveringRef.current) {
        setIndex((i) => (i + 1) % images.length);
      }
    }, Math.max(2000, intervalMs));

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [autoPlay, intervalMs, images.length]);

  const goTo = (i: number) => {
    const len = images.length;
    if (len === 0) return;
    const next = ((i % len) + len) % len;
    setIndex(next);
  };

  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  const onMouseEnter = () => {
    if (pauseOnHover) isHoveringRef.current = true;
  };

  const onMouseLeave = () => {
    if (pauseOnHover) isHoveringRef.current = false;
  };

  if (images.length === 0) {
    return (
      <div
        className={styles.carousel}
        role="region"
        aria-label="Image carousel"
      >
        <div className={styles.empty}>No images</div>
      </div>
    );
  }

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-label="Image carousel"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div
        className={styles.track}
        style={{ transform: `translateX(${-index * 100}%)` }}
      >
        {images.map((src, i) => (
          <div className={styles.slide} key={`${i}-${src}`}>
            <img
              className={styles.image}
              src={src}
              alt={`Slide ${i + 1} of ${images.length}`}
              draggable={false}
            />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            className={`${styles.navBtn} ${styles.prev}`}
            aria-label="Previous image"
            onClick={prev}
          >
            ‹
          </button>
          <button
            type="button"
            className={`${styles.navBtn} ${styles.next}`}
            aria-label="Next image"
            onClick={next}
          >
            ›
          </button>
        </>
      )}

      {showDots && images.length > 1 && (
        <div className={styles.dots} role="tablist" aria-label="Carousel dots">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-controls={`slide-${i}`}
              className={`${styles.dot} ${i === index ? styles.activeDot : ""}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}

      {/* mini painel opcional para demonstrar alteração via useState */}
      {isVisible && (
        <div className={styles.devPanel} aria-hidden="true">
          <label>
            <input
              type="checkbox"
              checked={autoPlay}
              onChange={(e) => setAutoPlay(e.target.checked)}
            />
            autoplay
          </label>
          <label>
            intervalo:
            <input
              type="number"
              min={1000}
              step={500}
              value={intervalMs}
              onChange={(e) => setIntervalMs(Number(e.target.value || 10000))}
            />
            ms
          </label>
          <label>
            <input
              type="checkbox"
              checked={showDots}
              onChange={(e) => setShowDots(e.target.checked)}
            />
            dots
          </label>
        </div>
      )}
    </div>
  );
};

export default NewsBoxCar;
