import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';

/**
 * Recreates the reference fixed full-viewport Swiper fade background slider
 * (4 slides, ~3.2s autoplay cadence, 700ms opacity cross-fade, no arrows/dots).
 */
export default function BackgroundSlider({ slides }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (event) => setReducedMotion(event.matches);
    mq.addEventListener?.('change', handler);
    return () => mq.removeEventListener?.('change', handler);
  }, []);

  if (!slides?.length) return null;

  return (
    <div className="bg-slider-shell" aria-hidden="true">
      {reducedMotion ? (
        <img
          src={slides[0].src}
          alt=""
          className="bg-slider-img"
        />
      ) : (
        <Swiper
          className="bg-slider-swiper"
          modules={[Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={700}
          loop
          allowTouchMove={false}
          autoplay={{
            delay: 3200,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
          }}
        >
          {slides.map((slide, index) => (
            <SwiperSlide key={slide.src}>
              <img
                src={slide.src}
                alt=""
                className="bg-slider-img"
                loading={index === 0 ? 'eager' : 'lazy'}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
      <div className="bg-slider-scrim" />
    </div>
  );
}
