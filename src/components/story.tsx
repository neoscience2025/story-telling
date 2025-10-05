import React, { useEffect, useRef, useState } from 'react';

type PuzzleProps = {
    dimension: number;
    onComplete?: () => void;
    imageUrl: string;
};

const Puzzle = ({ dimension, onComplete, imageUrl }: PuzzleProps) => {
    const piecesContainerRef = useRef<HTMLDivElement | null>(null);
    const boardContainerRef = useRef<HTMLDivElement | null>(null);
    const completionMessageRef = useRef<HTMLParagraphElement | null>(null);

    const gridColsMap = {
        3: 'grid-cols-3',
        4: 'grid-cols-4',
        5: 'grid-cols-5',
    };

    const gridClass = gridColsMap[dimension] || 'grid-cols-4';

    useEffect(() => {
        const PUZZLE_DIMENSION = dimension;
        const piecesContainer = piecesContainerRef.current;
        const boardContainer = boardContainerRef.current;
        const completionMessage = completionMessageRef.current;
        let selectedPiece: HTMLDivElement | null = null;
        let correctPieces = 0;

        // Clear previous puzzle
        if (piecesContainer) piecesContainer.innerHTML = '';
        if (boardContainer) boardContainer.innerHTML = '';

        function initializePuzzle() {
            if (!piecesContainer || !boardContainer) return;
            const pieces: HTMLDivElement[] = [];
            for (let i = 0; i < PUZZLE_DIMENSION * PUZZLE_DIMENSION; i++) {
                const piece = document.createElement('div');
                piece.classList.add('puzzle-piece', 'w-full', 'h-full', 'rounded-md');
                piece.style.backgroundImage = `url(${imageUrl})`;
                const col = i % PUZZLE_DIMENSION;
                const row = Math.floor(i / PUZZLE_DIMENSION);
                piece.style.backgroundSize = `${PUZZLE_DIMENSION * 100}% ${PUZZLE_DIMENSION * 100}%`;
                piece.style.backgroundPosition = `${(col * 100) / (PUZZLE_DIMENSION - 1)}% ${(row * 100) / (PUZZLE_DIMENSION - 1)}%`;
                piece.dataset.id = String(i);
                pieces.push(piece);

                const placeholder = document.createElement('div');
                placeholder.classList.add('placeholder', 'w-full', 'h-full', 'rounded-md');
                placeholder.dataset.id = String(i);
                boardContainer.appendChild(placeholder);
            }
            pieces.sort(() => Math.random() - 0.5).forEach((p) => piecesContainer.appendChild(p));
            addPuzzleEventListeners();
        }

        function handlePieceClick(piece: HTMLDivElement) {
            if (piece.classList.contains('correct')) return;
            if (selectedPiece) selectedPiece.classList.remove('selected');
            if (selectedPiece === piece) {
                selectedPiece = null;
            } else {
                selectedPiece = piece;
                selectedPiece.classList.add('selected');
            }
        }

        function handlePlaceholderClick(placeholder: HTMLDivElement) {
            if (!selectedPiece || placeholder.hasChildNodes()) return;
            if (selectedPiece.dataset.id === placeholder.dataset.id) {
                placeholder.appendChild(selectedPiece);
                selectedPiece.classList.remove('selected');
                selectedPiece.classList.add('correct');
                selectedPiece = null;
                correctPieces++;
                if (correctPieces === PUZZLE_DIMENSION * PUZZLE_DIMENSION) {
                    completePuzzle();
                }
            } else {
                placeholder.style.transition = 'all 0.3s ease';
                placeholder.style.borderColor = '#ef4444';
                placeholder.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    placeholder.style.borderColor = '';
                    placeholder.style.transform = '';
                }, 300);
                if (selectedPiece) {
                    selectedPiece.classList.remove('selected');
                    selectedPiece = null;
                }
            }
        }

        function pieceClickListener(event: Event) {
            const target = event.currentTarget as HTMLDivElement | null;
            if (target) handlePieceClick(target);
        }
        function placeholderClickListener(event: Event) {
            const target = event.currentTarget as HTMLDivElement | null;
            if (target) handlePlaceholderClick(target);
        }

        function addPuzzleEventListeners() {
            if (!piecesContainer || !boardContainer) return;
            piecesContainer.querySelectorAll<HTMLDivElement>('.puzzle-piece').forEach((p) => p.addEventListener('click', pieceClickListener));
            boardContainer.querySelectorAll<HTMLDivElement>('.placeholder').forEach((ph) => ph.addEventListener('click', placeholderClickListener));
        }

        function completePuzzle() {
            if (completionMessage) completionMessage.classList.remove('hidden');
            setTimeout(() => {
                if (onComplete) {
                    onComplete();
                }
            }, 2000);
        }

        initializePuzzle();

    }, [dimension, onComplete, imageUrl]);

    return (
        <div id="puzzle-section" className="w-full h-full flex flex-col items-center justify-center p-4 transition-opacity duration-1000">
            <div className="flex flex-row gap-4 md:gap-8 items-start justify-center w-full px-4 overflow-x-auto">
                <div className="w-full max-w-md mx-auto min-w-[280px]">
                    <div ref={piecesContainerRef} className={`grid ${gridClass} gap-1 w-full aspect-square`}></div>
                </div>
                <div className="w-full max-w-md mx-auto min-w-[280px]">
                    <div ref={boardContainerRef} className={`grid ${gridClass} gap-1 w-full aspect-square bg-black/30 p-1 rounded-lg`}></div>
                </div>
            </div>
            <p ref={completionMessageRef} id="completion-message" className="mt-4 md:mt-6 text-lg md:text-xl text-green-400 font-semibold hidden text-center">¡Excelente! Has completado el rompecabezas. Iniciando simulación...</p>
        </div>
    );
}

type StoryProps = { onComplete?: () => void; onLevelSelected?: (imageUrl: string) => void };
type LevelKey = 'facil' | 'medio' | 'dificil';
type LevelConfig = { dimension: number; imageUrl: string };

const Story = ({ onComplete, onLevelSelected }: StoryProps) => {
    const [level, setLevel] = useState<LevelKey | null>(null);
    const levels: Record<LevelKey, LevelConfig> = {
        facil: {
            dimension: 3,
            imageUrl: 'https://www.nasa.gov/wp-content/uploads/2024/12/ngc602.jpg'
        },
        medio: {
            dimension: 4,
            imageUrl: 'https://www.nasa.gov/wp-content/uploads/2024/12/ngc602.jpg'
        },
        dificil: {
            dimension: 5,
            imageUrl: 'https://www.nasa.gov/wp-content/uploads/2024/12/ngc602.jpg'
        }
    };

    const selectLevel = (selectedLevel: LevelKey) => {
        setLevel(selectedLevel);
        if (onLevelSelected) onLevelSelected(levels[selectedLevel].imageUrl);
    };

    return (
        <div>
            <style>{`
                .puzzle-piece {
                    border: 1px solid rgba(0, 255, 255, 0.5);
                    transition: all 0.2s ease-in-out;
                    cursor: pointer;
                    box-shadow: 0 0 15px rgba(0, 255, 255, 0.2);
                }
                .placeholder {
                    border: 2px dashed #4b5563;
                    background-color: rgba(255, 255, 255, 0.05);
                    cursor: pointer;
                }
                .correct {
                    border: 2px solid #34d399;
                    box-shadow: 0 0 20px #34d399;
                    cursor: default;
                }
                .selected {
                    outline: 3px solid #0ea5e9;
                    outline-offset: 2px;
                    transform: scale(1.05);
                    box-shadow: 0 0 25px rgba(14, 165, 233, 0.7);
                }
                .level-button {
                    background-color: rgba(0, 255, 255, 0.1);
                    border: 1px solid rgba(0, 255, 255, 0.7);
                    color: rgba(0, 255, 255, 0.9);
                    transition: all 0.3s ease;
                }
                .level-button:hover {
                    background-color: rgba(0, 255, 255, 0.3);
                    box-shadow: 0 0 15px rgba(0, 255, 255, 0.5);
                }
            `}</style>
            <div className="text-center mb-4 md:mb-6">
                <h1 className="text-3xl md:text-5xl font-bold text-cyan-300 tracking-wider">Fase 1: El Rompecabezas Cósmico</h1>
                <p className="text-gray-400 mt-2 max-w-2xl mx-auto text-sm md:text-base">Selecciona un nivel para comenzar.</p>
            </div>

            {!level ? (
                <div className="flex flex-wrap justify-center gap-4">
                    <button className="level-button py-2 px-4 rounded-md" onClick={() => selectLevel('facil')}>Fácil (3x3)</button>
                    <button className="level-button py-2 px-4 rounded-md" onClick={() => selectLevel('medio')}>Medio (4x4)</button>
                    <button className="level-button py-2 px-4 rounded-md" onClick={() => selectLevel('dificil')}>Difícil (5x5)</button>
                </div>
            ) : (
                level && (
                    <Puzzle
                        dimension={levels[level].dimension}
                        onComplete={onComplete}
                        imageUrl={levels[level].imageUrl}
                    />
                )
            )}
        </div>
    );
};

export default Story;