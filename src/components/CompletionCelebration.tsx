import { useEffect, useState } from 'react';
import { caughtCount } from '@/lib/progress';

interface CompletionCelebrationProps {
  totalLetters: number;
  onRestart: () => void;
}

export const CompletionCelebration = ({ totalLetters, onRestart }: CompletionCelebrationProps) => {
  const [showSparkles, setShowSparkles] = useState(true);
  const caught = caughtCount();

  useEffect(() => {
    const timer = setTimeout(() => setShowSparkles(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {showSparkles && (
        <>
          <div className="absolute top-1/4 left-1/4 text-5xl animate-bounce">✨</div>
          <div className="absolute top-1/3 right-1/4 text-5xl animate-bounce [animation-delay:300ms]">🌟</div>
          <div className="absolute bottom-1/3 left-1/3 text-5xl animate-bounce [animation-delay:500ms]">✨</div>
        </>
      )}

      <div className="max-w-md w-full text-center relative z-10">
        <div className="text-8xl mb-4 animate-celebration">🏆</div>

        <h1 className="text-4xl font-bold text-accent mb-1">مبروك!</h1>
        <h2 className="text-2xl font-bold text-foreground mb-4">You caught them all!</h2>

        <p className="text-muted-foreground mb-8">
          You've learned all {totalLetters} hijaiyah letters with your Pokémon friends.
        </p>

        <div className="bg-card border border-accent rounded-2xl p-6 mb-8 shadow-[0_0_20px_-4px_oklch(0.82_0.15_85_/_0.5)]">
          <p className="text-sm font-semibold text-accent mb-1">Letters caught</p>
          <p className="text-5xl font-bold text-foreground tabular-nums">{caught}/{totalLetters}</p>
        </div>

        <button
          onClick={onRestart}
          className="w-full bg-primary text-primary-foreground font-bold text-xl py-4 rounded-2xl shadow-[0_6px_0_0_oklch(0.4_0.16_25)] active:shadow-[0_2px_0_0_oklch(0.4_0.16_25)] active:translate-y-1 transition-all"
        >
          Back to the letters
        </button>
      </div>
    </div>
  );
};
