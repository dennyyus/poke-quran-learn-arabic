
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

// Different Pokemon for each question
const quizPokemon = ['pikachu', 'charizard', 'blastoise', 'venusaur', 'jigglypuff', 'psyduck'];

export const QuizComponent = ({ lesson, onComplete, onBack }: QuizComponentProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);

  // Quiz questions with different Pokemon and harakat
  const questions = [
    {
      question: `Which letter does this Pokemon start with?`,
      pokemonName: quizPokemon[0],
      correctAnswer: lesson.letter,
      options: [
        lesson.letter,
        ...distractorLetters.filter(l => l !== lesson.letter).slice(0, 3)
      ].sort(() => Math.random() - 0.5)
    },
    {
      question: `What is the first letter of this Pokemon?`,
      pokemonName: quizPokemon[1],
      correctAnswer: lesson.letter,
      options: [
        lesson.letter,
        ...distractorLetters.filter(l => l !== lesson.letter).slice(4, 7)
      ].sort(() => Math.random() - 0.5)
    },
    {
      question: `Find the first letter with harakat`,
      pokemonName: quizPokemon[2],
      correctAnswer: lesson.letter + harakat[Math.floor(Math.random() * harakat.length)],
      options: [
        lesson.letter + harakat[0],
        lesson.letter + harakat[1],
        lesson.letter + harakat[2],
        distractorLetters.filter(l => l !== lesson.letter)[0] + harakat[0]
      ].sort(() => Math.random() - 0.5)
    }
  ];

  const currentQ = questions[currentQuestion];

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
    setShowResult(true);
    
    if (answer === currentQ.correctAnswer || (currentQuestion === 2 && answer.includes(lesson.letter))) {
      setScore(score + 1);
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
  };

  if (quizComplete) {
    const percentage = (score / questions.length) * 100;
    const passed = percentage >= 66;

    return (
      <div className="min-h-screen p-4 flex items-center justify-center">
        <Card className="bg-white border-4 border-pokemon-yellow rounded-3xl shadow-lg max-w-2xl w-full p-6 md:p-8 text-center">
          <div className="text-6xl md:text-8xl mb-6">
            {passed ? '🎉' : '💪'}
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-pokemon-blue mb-4">
            {passed ? 'Excellent!' : 'Good try!'}
          </h2>
          
          <div className="text-5xl md:text-6xl font-bold text-pokemon-green mb-4">
            {score}/{questions.length}
          </div>
          
          <p className="text-lg md:text-xl text-pokemon-purple mb-6">
            {passed 
              ? 'You mastered the letter!'
              : 'Keep practicing!'
            }
          </p>

          <div className="bg-yellow-100 p-4 md:p-6 rounded-2xl mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-pokemon-orange mb-2">Letter</h3>
                <div className="arabic-letter text-pokemon-blue">
                  {lesson.letter}
                </div>
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-pokemon-orange mb-2">Pokemon</h3>
                <PokemonCard pokemonName={lesson.pokemonName} isPreview={true} />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!passed && (
              <Button
                onClick={handleQuizRestart}
                className="bg-pokemon-blue hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-2xl"
              >
                Try Again 🔄
              </Button>
            )}
            
            <Button
              onClick={onComplete}
              className="bg-pokemon-green hover:bg-green-600 text-white font-bold py-3 px-6 rounded-2xl"
            >
              {passed ? 'Continue' : 'Continue Anyway'} ✨
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 md:mb-6">
          <Button
            onClick={onBack}
            variant="outline"
            className="flex items-center gap-2 text-base md:text-lg p-3 md:p-4 rounded-2xl"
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

        {/* Progress Bar */}
        <div className="mb-6 md:mb-8">
          <div className="bg-gray-200 rounded-full h-3 md:h-4">
            <div 
              className="bg-pokemon-blue h-3 md:h-4 rounded-full transition-all duration-500"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question with Pokemon */}
        <Card className="bg-white border-4 border-pokemon-yellow rounded-3xl shadow-lg p-6 md:p-8 mb-6 md:mb-8">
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
          {currentQ.options.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = option === currentQ.correctAnswer || (currentQuestion === 2 && option.includes(lesson.letter));
            
            return (
              <div key={index} className="relative">
                <Card
                  className={`p-4 md:p-6 text-center cursor-pointer transition-all duration-300 border-4 relative ${
                    showResult && isSelected
                      ? isCorrect 
                        ? 'border-green-500 bg-white' 
                        : 'border-red-500 bg-red-50'
                      : 'border-pokemon-yellow hover:border-pokemon-blue hover:shadow-lg hover:scale-105'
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

        {/* Result Message */}
        {showResult && (
          <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
            <div className={`text-4xl md:text-6xl animate-celebration ${
              (selectedAnswer === currentQ.correctAnswer || (currentQuestion === 2 && selectedAnswer?.includes(lesson.letter))) ? 'text-green-500' : 'text-red-500'
            }`}>
              {(selectedAnswer === currentQ.correctAnswer || (currentQuestion === 2 && selectedAnswer?.includes(lesson.letter))) ? '🎉 Correct!' : '💪 Try again!'}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
