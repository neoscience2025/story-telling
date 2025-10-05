import React from 'react';

// Fondo atmosférico inspirado en la imagen de referencia
function SplashCursor() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        backgroundImage: `url(${new URL('./components/Tomado\ de\ mecha-break-review-2.webp', import.meta.url).href})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        filter: 'brightness(0.35) saturate(1.1)',
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(80% 60% at 50% 20%, rgba(56,189,248,0.25) 0%, rgba(0,0,0,0.2) 40%, rgba(0,0,0,0.65) 100%)',
        }}
      />
    </div>
  );
}

export default SplashCursor;



