import React, { useState, useEffect, useRef } from 'react';
import HTMLFlipBook from 'react-pageflip';

function Book({ backgroundUrl }) {
  const [bookData, setBookData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const containerRef = useRef(null);
  const [dims, setDims] = useState({ width: 320, height: 480 });

  useEffect(() => {
    fetch('/partes.json')
      .then((response) => response.json())
      .then((data) => {
        setBookData(data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching book data:', error);
        setIsLoading(false);
      });
  }, []);

  useEffect(() => {
    function recalc() {
      const padding = 32; // 16px por lado
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Proporción base 370x500 ~ 0.74, versión más compacta
      const baseRatio = 500 / 370;
      const maxHeight = Math.max(360, Math.min(vh - padding, 900));
      const widthFromHeight = Math.floor(maxHeight / baseRatio);
      const maxWidth = Math.max(280, Math.min(vw - padding, 720));
      const width = Math.min(widthFromHeight, maxWidth);
      const height = Math.floor(width * baseRatio);
      setDims({ width, height });
    }
    recalc();
    window.addEventListener('resize', recalc);
    return () => window.removeEventListener('resize', recalc);
  }, []);

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen bg-gray-900 text-white">Cargando cuaderno...</div>;
  }

  if (!bookData) {
    return <div className="flex justify-center items-center h-screen bg-gray-900 text-white">Error al cargar el libro.</div>;
  }

  // Páginas 1x1: una imagen por hoja

  return (
    <div className="relative z-0 flex justify-center items-center min-h-screen w-full p-0 overflow-auto">
      {(
        <div aria-hidden="true" className="fixed inset-0 -z-10">
          {backgroundUrl ? (
            <img
              src={backgroundUrl}
              alt="Fondo rompecabezas"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              crossOrigin="anonymous"
              style={{ filter: 'blur(6px) brightness(0.9)', transform: 'scale(1.06)', transformOrigin: 'center' }}
            />
          ) : (
            <img
              src={bookData.coverUrl}
              alt="Fondo portada"
              className="w-full h-full object-cover"
              style={{ filter: 'blur(6px) brightness(0.9)', transform: 'scale(1.06)', transformOrigin: 'center' }}
            />
          )}
        </div>
      )}
      <div className="fixed inset-0 -z-10 bg-black/25" />
      {/* Tejido espacio-tiempo bajo el libro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-[1]"
        style={{
          width: Math.max(480, Math.min(960, Math.floor(dims.width * 1.2))),
          height: Math.max(240, Math.min(520, Math.floor(dims.height * 0.45))),
          filter: 'drop-shadow(0 12px 30px rgba(0,0,0,0.6))',
          opacity: 0.9,
          backgroundImage: `
            radial-gradient(60% 100% at 50% 120%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 60%, transparent 100%),
            radial-gradient(50% 60% at 50% 40%, rgba(34,211,238,0.35) 0%, rgba(34,211,238,0.15) 40%, transparent 70%),
            radial-gradient(50% 60% at 50% 50%, rgba(59,130,246,0.25) 0%, rgba(59,130,246,0.12) 50%, transparent 80%),
            repeating-conic-gradient(from 0deg, rgba(255,255,255,0.12) 0deg 1deg, transparent 1deg 6deg)
          `,
          backgroundSize: '100% 100%, 100% 100%, 100% 100%, 30px 30px',
          backgroundBlendMode: 'screen',
          borderRadius: 9999,
          transform: 'perspective(800px) rotateX(60deg) scale(1.05)'
        }}
      />

      <div ref={containerRef} className="relative z-10 w-full max-w-[768px] p-4">
        <HTMLFlipBook
          width={dims.width}
          height={dims.height}
          size="fixed"
          minWidth={260}
          maxWidth={720}
          minHeight={360}
          maxHeight={900}
          maxShadowOpacity={0.7}
          showCover={true}
          drawShadow={true}
          usePortrait={false}
          mobileScrollSupport={true}
          style={{ margin: '0 auto' }}
          className="border border-black/40 shadow-2xl rounded-xl overflow-hidden bg-[#111]
          "
        >
          <div className="page bg-[#0f0f10]">
            <div className="page-content p-0 relative">
              <img src={bookData.coverUrl} alt="Portada" className="w-full h-full object-cover" />
              <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.5)]" />
            </div>
          </div>

          {bookData.pages.map((item, idx) => (
            <div className="page bg-[#0f0f10]" key={idx}>
              <div className="page-content h-full p-0 relative">
                <div className="relative w-full h-full overflow-hidden bg-[#f8f7f2]">
                  <img
                    src={item.imgUrl}
                    alt={item.alt}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-black/5 to-transparent pointer-events-none" />
                  <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_30px_rgba(0,0,0,0.25)]" />
                  <button
                    aria-label="Abrir video"
                    title="Abrir video"
                    onClick={() => window.open(item.videoUrl, '_blank', 'noopener,noreferrer')}
                    className="group absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-cyan-500/35 hover:bg-cyan-400/45 text-white/90 hover:text-white rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center shadow-md shadow-black/20 ring-1 ring-white/25 backdrop-blur-[1.5px] transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 sm:w-6 sm:h-6 drop-shadow">
                      <path d="M8 5v14l11-7L8 5z" />
                    </svg>
                  </button>
                  <div className="absolute bottom-0 left-0 right-0 p-1.5 sm:p-2">
                    <p className="text-center text-gray-200 text-[10px] sm:text-xs drop-shadow">{item.alt}</p>
                  </div>
                </div>
                {/* Grieta/gutter central para efecto realista en dos páginas */}
                <div className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-10 -translate-x-1/2 bg-gradient-to-r from-black/20 via-transparent to-black/20 blur-[1px]" />
              </div>
            </div>
          ))}
        </HTMLFlipBook>
      </div>
    </div>
  );
}

export default Book;
