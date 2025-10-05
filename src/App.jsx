import React, { useState } from 'react';
import Book from './components/Book';
import Story from './components/story';
import './App.css';
import SplashCursor from './SplashCursor'

function App() {
  const [showBook, setShowBook] = useState(false);
  const [loading, setLoading] = useState(false);
  const [puzzleBg, setPuzzleBg] = useState(null);

  const handlePuzzleComplete = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowBook(true);
    }, 2000); // 2 second loading screen
  };

  const handleLevelSelected = (imageUrl) => {
    setPuzzleBg(imageUrl);
  };

  return (
    <>
      {!showBook && <SplashCursor />}
      <div className="container">
        {!showBook ? (
          loading ? (
            <h1 className="text-3xl md:text-5xl font-bold text-cyan-300 tracking-wider">Cargando...</h1>
          ) : (
            <Story onComplete={handlePuzzleComplete} onLevelSelected={handleLevelSelected} />
          )
        ) : (
          <Book backgroundUrl={puzzleBg} />
        )}
      </div>
    </>
  );
}

export default App;