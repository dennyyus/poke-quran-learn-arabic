import { Volume2 } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
  const playWelcomeSound = () => {
    const utterance = new SpeechSynthesisUtterance('مرحبا بكم في تعلم الحروف العربية');
    utterance.lang = 'ar-SA';
    utterance.rate = 0.8;
    utterance.pitch = 1.1;

    const voices = speechSynthesis.getVoices();
    const arabicVoice = voices.find(voice => voice.lang.includes('ar'));
    if (arabicVoice) {
      utterance.voice = arabicVoice;
    }

    speechSynthesis.speak(utterance);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-lg w-full text-center">
        {/* Pokéball mark, shared identity with sarah-poke-learning's favicon */}
        <div className="mx-auto mb-6 w-16 h-16 relative animate-bounce-gentle">
          <div className="absolute inset-0 rounded-full bg-foreground" />
          <div
            className="absolute inset-0 rounded-full bg-primary"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 50%, 0 50%)' }}
          />
          <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-background" />
          <div className="absolute inset-0 m-auto w-5 h-5 rounded-full bg-background border-4 border-foreground" />
        </div>

        <h1 className="text-5xl font-bold text-foreground mb-2 tracking-tight">
          Pokémon Arabic
        </h1>
        <p className="text-lg text-muted-foreground mb-6">
          Catch a Pokémon for every hijaiyah letter
        </p>

        <button
          onClick={playWelcomeSound}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <Volume2 className="w-4 h-4" />
          Hear the welcome message
        </button>

        <button
          onClick={onStart}
          className="w-full bg-primary text-primary-foreground text-2xl font-bold py-5 px-8 rounded-2xl shadow-[0_6px_0_0_oklch(0.4_0.16_25)] active:shadow-[0_2px_0_0_oklch(0.4_0.16_25)] active:translate-y-1 transition-all mb-8"
        >
          Start Learning
        </button>

        <div className="text-left bg-card border border-border rounded-2xl p-5 space-y-3">
          <p className="text-sm font-semibold text-accent">How to play</p>
          <p className="text-foreground">
            Walk through the letters, meet the Pokémon that goes with each one, then answer a
            few quick questions. There's no losing — every try helps you catch the letter.
          </p>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">Made for Sarah, age 5+</p>
      </div>
    </div>
  );
};
