import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
const CELL_IMG = 'https://logo12.gamer.gd/cvb.png';
import GOOD_IMG from '../assets/apple-good.png';
import BAD_IMG from '../assets/apple-bad.png';


import { translations } from '../translations';
import { Language } from '../types';

const MotionDiv = motion.div as any;

export const MULTIPLIERS = [
  { value: '1.23', label: 'x1.23', goodCount: 4, badCount: 1 },
  { value: '1.54', label: 'x1.54', goodCount: 4, badCount: 1 },
  { value: '1.94', label: 'x1.94', goodCount: 4, badCount: 1 },
  { value: '2.41', label: 'x2.41', goodCount: 4, badCount: 1 },
  { value: '4.02', label: 'x4.02', goodCount: 3, badCount: 2 },
  { value: '6.71', label: 'x6.71', goodCount: 3, badCount: 2 },
  { value: '11.18', label: 'x11.18', goodCount: 3, badCount: 2 },
  { value: '27.97', label: 'x27.97', goodCount: 2, badCount: 3 },
  { value: '69.93', label: 'x69.93', goodCount: 2, badCount: 3 },
  { value: '349.68', label: 'x349.68', goodCount: 1, badCount: 4 },
];

interface GridProps {
  path: number[]; 
  isAnalyzing: boolean;
  predictionId?: string;
  gridData?: boolean[][]; 
  activeOddIndex: number;
  language: Language;
}

const COLS = 5;


export const Grid: React.FC<GridProps> = ({ 
  path, 
  isAnalyzing, 
  predictionId, 
  gridData, 
  activeOddIndex,
  language 
}) => {
  const [showSuccessFlash, setShowSuccessFlash] = useState(false);
  const t = (translations as any)[language];

  const isHasPrediction = !isAnalyzing && Boolean(predictionId) && path.length > 0;
  const rowIndex = activeOddIndex >= 0 && activeOddIndex < 10 ? activeOddIndex : 0;
  const multiplier = MULTIPLIERS[rowIndex];
  const recommendedCol = path[rowIndex] !== undefined ? path[rowIndex] : -1;
  const rowGrid = gridData ? gridData[rowIndex] : null;

  useEffect(() => {
    if (isHasPrediction) {
      setShowSuccessFlash(true);
      const timer = setTimeout(() => setShowSuccessFlash(false), 800);
      return () => clearTimeout(timer);
    }
  }, [predictionId, isHasPrediction]);

  return (
    <div dir="ltr" style={{ direction: 'ltr' }} className="relative w-full mx-auto select-none flex flex-col items-center bg-transparent">
      <div className={`w-full max-w-md flex flex-col items-center gap-3 p-2 relative z-10 transition-all duration-500 ${showSuccessFlash ? 'brightness-125 scale-[1.02]' : ''}`}>
        
        {/* Selected Multiplier Header Indicator */}
        <div dir={language === 'ar' ? 'rtl' : 'ltr'} className="flex items-center justify-between w-full max-w-[300px] px-3 py-1.5 bg-transparent border border-white/10 rounded-xl backdrop-blur-md">
          <span className="text-xs text-white/50 font-bold">
            {language === 'ar' ? 'المستوى المحدّد:' : 'Current Multiplier:'}
          </span>
          <span 
            className="text-sm font-black px-3 py-0.5 rounded-lg bg-transparent border"
            style={{ color: 'var(--primary-color)', borderColor: 'rgba(var(--primary-color-rgb), 0.5)' }}
          >
            {multiplier.label}
          </span>
        </div>

        {/* SINGLE ROW DISPLAY OF 5 ROUND CELLS WITH CIRCULAR FRAMES */}
        <motion.div 
          key={`single-row-${rowIndex}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          dir="ltr"
          style={{ direction: 'ltr' }}
          className="flex flex-row items-center justify-center gap-2.5 w-full max-w-[340px] my-2"
        >
          {Array.from({ length: COLS }).map((_, colIndex) => {
            const isGoodApple = isHasPrediction && rowGrid ? rowGrid[colIndex] : false;

            return (
              <div
                key={`cell-${rowIndex}-${colIndex}`}
                className={`relative h-[60px] w-[60px] sm:h-[64px] sm:w-[64px] shrink-0 rounded-full border-2 transition-all duration-300 overflow-hidden flex items-center justify-center ${
                  isHasPrediction
                    ? isGoodApple
                      ? 'border-[#EF4444] bg-black shadow-[0_0_20px_rgba(239,68,68,0.6),inset_0_0_12px_rgba(239,68,68,0.3)]'
                      : 'border-red-500/40 bg-black/90 shadow-[0_0_12px_rgba(239,68,68,0.25)]'
                    : 'border-[rgba(239,68,68,0.35)] bg-[rgba(239,68,68,0.06)] backdrop-blur-sm shadow-[inset_0_0_14px_rgba(239,68,68,0.15)] hover:border-[#EF4444]/60'
                }`}
              >
                {isHasPrediction ? (
                  <MotionDiv
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', damping: 12, stiffness: 180, delay: colIndex * 0.05 }}
                    className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-full p-1"
                  >
                    <img
                      src={isGoodApple ? GOOD_IMG : BAD_IMG}
                      alt={isGoodApple ? 'safe' : 'bad'}
                      className={`h-full w-full object-contain rounded-full transition-transform ${
                        isGoodApple
                          ? 'drop-shadow-[0_0_14px_rgba(239,68,68,0.85)] scale-105'
                          : 'opacity-90 drop-shadow-[0_0_8px_rgba(255,90,90,0.55)] scale-95'
                      }`}
                    />
                  </MotionDiv>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      animate={isAnalyzing ? { scale: [1, 1.7, 1], opacity: [0.25, 1, 0.25] } : {}}
                      transition={{ duration: 1, repeat: Infinity, delay: colIndex * 0.15 }}
                      className={`h-2.5 w-2.5 rounded-full ${
                        isAnalyzing ? 'shadow-[0_0_10px_var(--primary-glow)]' : 'bg-white/20'
                      }`}
                      style={isAnalyzing ? { backgroundColor: 'var(--primary-color)' } : {}}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </motion.div>

      </div>
    </div>
  );
};

