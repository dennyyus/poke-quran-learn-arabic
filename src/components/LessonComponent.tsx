import { useState, useEffect } from 'react';
import { PokemonCard } from './PokemonCard';
import { QuizComponent } from './QuizComponent';
import { ArrowLeft, Volume2 } from 'lucide-react';

interface Lesson {
  letter: string;
  name: string;
  pokemonName: string;
  sound: string;
  examples: string[];
}

interface LessonComponentProps {
  lesson: Lesson;
  onComplete: () => void;
  onBack: () => void;
}

export const LessonComponent = ({ lesson, onComplete, onBack }: LessonComponentProps) => {
  const [step, setStep] = useState<'practice' | 'quiz'>('practice');
  const [voicesLoaded, setVoicesLoaded] = useState(false);

  const handleNextStep = () => {
    if (step === 'practice') {
      setStep('quiz');
    }
  };

  const handleQuizComplete = () => {
    onComplete();
  };

  const playLetterSound = () => {
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(lesson.sound);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.6;
    utterance.pitch = 1.1;
    utterance.volume = 1.0;

    const voices = speechSynthesis.getVoices();
    const arabicVoice = voices.find(voice =>
      voice.lang.includes('ar') ||
      voice.name.toLowerCase().includes('arabic')
    );

    if (arabicVoice) {
      utterance.voice = arabicVoice;
    }

    const button = document.getElementById('letter-sound-btn');
    if (button) {
      button.classList.add('animate-pulse');
      setTimeout(() => {
        button.classList.remove('animate-pulse');
      }, 1500);
    }

    utterance.onerror = (event) => {
      console.log('Speech synthesis error:', event);
    };

    speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    const loadVoices = () => {
      const voices = speechSynthesis.getVoices();
      if (voices.length > 0) {
        setVoicesLoaded(true);
      }
    };

    loadVoices();
    speechSynthesis.addEventListener('voiceschanged', loadVoices);

    return () => {
      speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      speechSynthesis.cancel();
    };
  }, []);

  if (step === 'quiz') {
    return (
      <QuizComponent
        lesson={lesson}
        onComplete={handleQuizComplete}
        onBack={() => setStep('practice')}
      />
    );
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <h1 className="text-lg font-bold text-foreground">{lesson.name}</h1>
          <div className="w-12" />
        </div>

        <div className="text-center mb-8">
          <button
            id="letter-sound-btn"
            onClick={playLetterSound}
            disabled={!voicesLoaded}
            className="dex-circle w-40 h-40 mx-auto flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-transform"
          >
            <span className="arabic-letter text-foreground relative z-[1]">{lesson.letter}</span>
          </button>
          <button
            onClick={playLetterSound}
            className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Volume2 className="w-4 h-4" />
            Tap the letter to hear it
          </button>
        </div>

        <div className="flex flex-col items-center mb-10">
          <p className="text-sm font-semibold text-accent mb-3">Say the Pokémon's name out loud</p>
          <PokemonCard pokemonName={lesson.pokemonName} />
        </div>

        <button
          onClick={handleNextStep}
          className="w-full bg-primary text-primary-foreground font-bold text-xl py-4 rounded-2xl shadow-[0_6px_0_0_oklch(0.4_0.16_25)] active:shadow-[0_2px_0_0_oklch(0.4_0.16_25)] active:translate-y-1 transition-all"
        >
          I'm ready for the quiz
        </button>
      </div>
    </div>
  );
};
