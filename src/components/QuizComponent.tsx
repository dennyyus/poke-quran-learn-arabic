

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { PokemonCard } from './PokemonCard';
import { ArrowLeft } from 'lucide-react';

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
  // Create a cheerful sound using Web Audio API
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  // Cheerful ascending melody
  const frequencies = [523.25, 659.25, 783.99]; // C5, E5, G5
  let time = audioContext.currentTime;
  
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

const playIncorrectSound = () => {
  // Create a gentle "try again" sound
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();
  
  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);
  
  // Gentle descending tone
  oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
  oscillator.frequency.linearRampToValueAtTime(330, audioContext.currentTime + 0.3);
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

  // Get Pokemon that start with the same letter as the lesson
  const matchingPokemon = getPokemonForLetter(lesson.letter);

  // Quiz questions with different Pokemon that match the letter phonetically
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

  // Generate options once when component mounts
  useEffect(() => {
    const options = questions.map((q, index) => {
      if (index === 2) {
        // For harakat question
        return [
          lesson.letter + harakat[0],
          lesson.letter + harakat[1],
          lesson.letter + harakat[2],
          distractorLetters.filter(l => l !== lesson.letter)[0] + harakat[0]
        ].sort(() => Math.random() - 0.5);
      } else {
        // For regular questions
        return [
          lesson.letter,
          ...distractorLetters.filter(l => l !== lesson.letter).slice(index * 3, (index * 3) + 3)
        ].sort(() => Math.random() - 0.5);
      }
    });
    setQuestionOptions(options);
  }, [lesson.letter]);

  const currentQ = questions[currentQuestion];
  const currentOptions = questionOptions[currentQuestion] || [];

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
    setShowResult(true);
    
    const isCorrect = answer === currentQ.correctAnswer || (currentQuestion === 2 && answer.includes(lesson.letter));
    
    if (isCorrect) {
      setScore(score + 1);
      playCorrectSound();
    } else {
      playIncorrectSound();
    }

    // Auto-advance after showing result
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

  const handleQuizRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setQuizComplete(false);
    // Regenerate options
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
  };

  const handleContinue = () => {
    onComplete();
  };

  if (quizComplete) {
    const percentage = (score / questions.length) * 100;
    const passed = percentage >= 66;

    return (
      <div className="min-h-screen p-4 flex items-center justify-center">
        <Card className="bg-white rounded-3xl shadow-lg max-w-2xl w-full p-6 md:p-8 text-center border border-gray-200">
          <div className="text-6xl md:text-8xl mb-6">
            {passed ? '🎉' : '💪'}
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
            {passed ? 'Excellent!' : 'Good try!'}
          </h2>
          
          <div className="text-5xl md:text-6xl font-bold text-green-600 mb-4">
            {score}/{questions.length}
          </div>
          
          <p className="text-lg md:text-xl text-purple-600 mb-6">
            {passed 
              ? 'You mastered the letter!'
              : 'Keep practicing!'
            }
          </p>

          <div className="bg-gray-50 p-4 md:p-6 rounded-2xl mb-6 border border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-orange-600 mb-2">Letter</h3>
                <div className="text-6xl md:text-8xl font-bold text-blue-600 font-arabic">
                  {lesson.letter}
                </div>
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-orange-600 mb-2">Pokemon</h3>
                <PokemonCard pokemonName={lesson.pokemonName} isPreview={true} />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!passed && (
              <Button
                onClick={handleQuizRestart}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
              >
                Try Again 🔄
              </Button>
            )}
            
            <Button
              onClick={handleContinue}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all"
            >
              {passed ? 'Continue' : 'Continue Anyway'} ✨
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  // Don't render if options aren't ready
  if (currentOptions.length === 0) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen p-4 relative">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <Button
            onClick={onBack}
            variant="outline"
            className="flex items-center gap-2 text-base md:text-lg p-3 md:p-4 rounded-2xl shadow-md hover:shadow-lg transition-all"
          >
            <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
            Back
          </Button>
          
          <div className="text-center">
            <h1 className="text-2xl md:text-3xl font-bold text-pokemon-blue">
              Quiz Time!
            </h1>
            <p className="text-base md:text-lg text-pokemon-purple">
              Question {currentQuestion + 1} of {questions.length}
            </p>
          </div>
          
          <div className="text-right">
            <div className="text-xl md:text-2xl font-bold text-pokemon-green">
              {score}/{questions.length}
            </div>
          </div>
        </div>

        {/* Question with Pokemon */}
        <Card className="bg-white rounded-3xl shadow-lg p-6 md:p-8 mb-6 md:mb-8 border border-gray-200">
          <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-pokemon-blue mb-4 md:mb-6">
              {currentQ.question}
            </h2>

            {/* Always show Pokemon */}
            <div className="mb-6 md:mb-8">
              <PokemonCard pokemonName={currentQ.pokemonName} />
            </div>
          </div>
        </Card>

        {/* Answer Options */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {currentOptions.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = option === currentQ.correctAnswer || (currentQuestion === 2 && option.includes(lesson.letter));
            
            return (
              <div key={index} className="relative">
                <Card
                  className={`p-4 md:p-6 text-center cursor-pointer transition-all duration-300 relative border border-gray-200 ${
                    showResult && isSelected
                      ? isCorrect 
                        ? 'border-green-500 bg-green-50 shadow-lg' 
                        : 'border-red-500 bg-red-50 shadow-lg'
                      : 'hover:border-blue-400 hover:shadow-lg hover:scale-105 bg-white shadow-md'
                  }`}
                  onClick={() => !showResult && handleAnswerSelect(option)}
                >
                  {showResult && isSelected && (
                    <div className={`absolute -top-2 -right-2 text-2xl md:text-3xl ${isCorrect ? 'text-green-500' : 'text-red-500'}`}>
                      {isCorrect ? '✅' : '❌'}
                    </div>
                  )}
                  
                  <div className="arabic-letter text-pokemon-blue text-4xl md:text-5xl">
                    {option}
                  </div>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Shadow overlay when showing result */}
        {showResult && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40" />
        )}

        {/* Result Message with white background */}
        {showResult && (
          <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
            <div className={`bg-white p-6 md:p-8 rounded-3xl shadow-2xl border animate-celebration ${
              (selectedAnswer === currentQ.correctAnswer || (currentQuestion === 2 && selectedAnswer?.includes(lesson.letter))) 
                ? 'border-green-500 text-green-600' 
                : 'border-red-500 text-red-600'
            }`}>
              <div className="text-4xl md:text-6xl text-center mb-2">
                {(selectedAnswer === currentQ.correctAnswer || (currentQuestion === 2 && selectedAnswer?.includes(lesson.letter))) ? '🎉' : '💪'}
              </div>
              <div className="text-2xl md:text-3xl font-bold text-center">
                {(selectedAnswer === currentQ.correctAnswer || (currentQuestion === 2 && selectedAnswer?.includes(lesson.letter))) ? 'Correct!' : 'Try again!'}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
