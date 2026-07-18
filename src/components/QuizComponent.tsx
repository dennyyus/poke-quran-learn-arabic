import { useState, useEffect } from 'react';
import { PokemonCard } from './PokemonCard';
import { ArrowLeft } from 'lucide-react';
import { markCaught } from '@/lib/progress';

interface Lesson {
  letter: string;
  name: string;
  pokemonName: string;
  sound: string;
  examples: string[];
}

interface QuizComponentProps {
  lesson: Lesson;
  onComplete: () => void;
  onBack: () => void;
}

// Arabic letters for wrong answers
const distractorLetters = [
  'ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي'
];

// Harakat (diacritics)
const harakat = ['َ', 'ِ', 'ُ']; // fathah, kasrah, dhammah

// Expanded Pokemon for each letter - phonetically matched
const getPokemonForLetter = (letter: string) => {
  const pokemonByLetter: { [key: string]: string[] } = {
    'ا': ['alakazam', 'arbok', 'abra', 'aerodactyl', 'articuno', 'arcanine'],
    'ب': ['bulbasaur', 'butterfree', 'blastoise', 'bellsprout', 'beedrill', 'bengong'],
    'ت': ['totodile', 'tauros', 'tentacool', 'tangela', 'typhlosion', 'tyranitar'],
    'ث': ['tauros', 'tangela', 'tentacool'],
    'ج': ['jigglypuff', 'jolteon', 'jumpluff', 'jynx'],
    'ح': ['hitmonlee', 'hitmonchan', 'horsea', 'houndoom', 'houndour', 'hypno'],
    'خ': ['krabby', 'kadabra', 'kingler', 'kabuto', 'kabutops'],
    'د': ['diglett', 'dugtrio', 'ditto', 'dragonite', 'drowzee', 'doduo'],
    'ذ': ['dragonite', 'drowzee', 'dugtrio'],
    'ر': ['rapidash', 'raichu', 'rhyhorn', 'rhydon', 'raticate'],
    'ز': ['zubat', 'zapdos', 'zangoo'],
    'س': ['squirtle', 'snorlax', 'staryu', 'sandslash', 'slowpoke', 'scyther'],
    'ش': ['snorlax', 'shellder', 'slowpoke', 'staryu', 'sandslash'],
    'ص': ['sandslash', 'staryu', 'slowbro', 'squirtle', 'seel'],
    'ض': ['crobat', 'charizard', 'charmander'],
    'ط': ['tauros', 'tentacool', 'tangela', 'totodile', 'typhlosion'],
    'ظ': ['zapdos', 'zubat'],
    'ع': ['eevee', 'electrode', 'electabuzz'],
    'غ': ['gastly', 'gengar', 'geodude', 'golbat', 'gyarados'],
    'ف': ['fearow', 'feraligatr', 'forretress'],
    'ق': ['quagsire', 'quilava'],
    'ك': ['kadabra', 'krabby', 'kingler', 'kabuto', 'kabutops'],
    'ل': ['lapras', 'lickitung', 'lugia'],
    'م': ['machamp', 'magikarp', 'mewtwo', 'moltres', 'mew', 'machoke'],
    'ن': ['noctowl', 'nidoking', 'nidoqueen', 'ninetales'],
    'ه': ['hitmonlee', 'hitmonchan', 'horsea', 'houndoom', 'hypno'],
    'و': ['wartortle', 'weepinbell', 'weezing', 'wigglytuff'],
    'ي': ['yanma', 'yanmega']
  };

  return pokemonByLetter[letter] || ['pikachu'];
};

// Audio feedback functions
const playCorrectSound = () => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const frequencies = [523.25, 659.25, 783.99]; // C5, E5, G5
  const time = audioContext.currentTime;

  frequencies.forEach((freq, index) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();

    osc.connect(gain);
    gain.connect(audioContext.destination);

    osc.frequency.setValueAtTime(freq, time + index * 0.1);
    osc.type = 'sine';

    gain.gain.setValueAtTime(0, time + index * 0.1);
    gain.gain.linearRampToValueAtTime(0.3, time + index * 0.1 + 0.05);
    gain.gain.linearRampToValueAtTime(0, time + index * 0.1 + 0.15);

    osc.start(time + index * 0.1);
    osc.stop(time + index * 0.1 + 0.15);
  });
};

const playTryAgainSound = () => {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
  oscillator.frequency.linearRampToValueAtTime(392, audioContext.currentTime + 0.3);
  oscillator.type = 'sine';

  gainNode.gain.setValueAtTime(0, audioContext.currentTime);
  gainNode.gain.linearRampToValueAtTime(0.2, audioContext.currentTime + 0.05);
  gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + 0.3);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.3);
};

export const QuizComponent = ({ lesson, onComplete, onBack }: QuizComponentProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [questionOptions, setQuestionOptions] = useState<string[][]>([]);

  const matchingPokemon = getPokemonForLetter(lesson.letter);

  const questions = [
    {
      question: `What is the first letter of this Pokemon?`,
      pokemonName: matchingPokemon[0] || lesson.pokemonName,
      correctAnswer: lesson.letter,
    },
    {
      question: `Which letter does this Pokemon start with?`,
      pokemonName: matchingPokemon[1] || matchingPokemon[0] || lesson.pokemonName,
      correctAnswer: lesson.letter,
    },
    {
      question: `Find the first letter with harakat`,
      pokemonName: matchingPokemon[2] || matchingPokemon[0] || lesson.pokemonName,
      correctAnswer: lesson.letter + harakat[Math.floor(Math.random() * harakat.length)],
    }
  ];

  useEffect(() => {
    const options = questions.map((q, index) => {
      if (index === 2) {
        return [
          lesson.letter + harakat[0],
          lesson.letter + harakat[1],
          lesson.letter + harakat[2],
          distractorLetters.filter(l => l !== lesson.letter)[0] + harakat[0]
        ].sort(() => Math.random() - 0.5);
      } else {
        return [
          lesson.letter,
          ...distractorLetters.filter(l => l !== lesson.letter).slice(index * 3, (index * 3) + 3)
        ].sort(() => Math.random() - 0.5);
      }
    });
    setQuestionOptions(options);
  }, [lesson.letter]);

  useEffect(() => {
    if (quizComplete) {
      markCaught(lesson.letter);
    }
  }, [quizComplete, lesson.letter]);

  const currentQ = questions[currentQuestion];
  const currentOptions = questionOptions[currentQuestion] || [];

  const isAnswerCorrect = (answer: string) =>
    answer === currentQ.correctAnswer || (currentQuestion === 2 && answer.includes(lesson.letter));

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
    setShowResult(true);

    if (isAnswerCorrect(answer)) {
      setScore(score + 1);
      playCorrectSound();
    } else {
      playTryAgainSound();
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setQuizComplete(true);
      }
    }, 2000);
  };

  const handleContinue = () => {
    onComplete();
  };

  if (quizComplete) {
    return (
      <div className="min-h-screen p-4 flex items-center justify-center">
        <div className="max-w-md w-full text-center">
          <div className="text-7xl mb-4">🎉</div>
          <h2 className="text-3xl font-bold text-foreground mb-2">You caught it!</h2>
          <p className="text-muted-foreground mb-6">{score}/{questions.length} on the first try — nice work.</p>

          <div className="bg-card border border-border rounded-2xl p-6 mb-6 flex items-center justify-around">
            <span className="arabic-letter text-foreground text-5xl">{lesson.letter}</span>
            <PokemonCard pokemonName={lesson.pokemonName} isPreview />
          </div>

          <button
            onClick={handleContinue}
            className="w-full bg-primary text-primary-foreground font-bold text-xl py-4 rounded-2xl shadow-[0_6px_0_0_oklch(0.4_0.16_25)] active:shadow-[0_2px_0_0_oklch(0.4_0.16_25)] active:translate-y-1 transition-all"
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  if (currentOptions.length === 0) {
    return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading...</div>;
  }

  return (
    <div className="min-h-screen p-4 relative">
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
          <p className="text-sm text-muted-foreground">
            Question {currentQuestion + 1} of {questions.length}
          </p>
          <div className="text-sm font-semibold text-accent tabular-nums">
            {score}/{questions.length}
          </div>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-xl font-bold text-foreground mb-6">{currentQ.question}</h2>
          <PokemonCard pokemonName={currentQ.pokemonName} />
        </div>

        {/* Answer Options */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {currentOptions.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = isAnswerCorrect(option);
            const revealCorrect = showResult && isCorrect;
            const fadedWrong = showResult && !isCorrect && !isSelected;

            return (
              <button
                key={index}
                disabled={showResult}
                onClick={() => handleAnswerSelect(option)}
                className={`rounded-2xl p-4 text-center transition-all duration-300 border ${
                  revealCorrect
                    ? 'border-accent bg-accent/10 shadow-[0_0_14px_-2px_oklch(0.82_0.15_85_/_0.5)]'
                    : 'border-border bg-card hover:border-primary/60 hover:scale-105'
                } ${fadedWrong ? 'opacity-40' : ''}`}
              >
                <div className="arabic-letter text-foreground text-4xl">{option}</div>
              </button>
            );
          })}
        </div>

        {/* Result toast */}
        {showResult && (
          <div className="fixed inset-x-0 bottom-6 flex justify-center z-50 pointer-events-none px-4">
            <div className="bg-card border border-border rounded-2xl shadow-lg px-6 py-3 flex items-center gap-2">
              <span className="text-2xl">{isAnswerCorrect(selectedAnswer ?? '') ? '🎉' : '💪'}</span>
              <span className="font-bold text-foreground">
                {isAnswerCorrect(selectedAnswer ?? '') ? 'Correct!' : "So close — here's the letter!"}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
