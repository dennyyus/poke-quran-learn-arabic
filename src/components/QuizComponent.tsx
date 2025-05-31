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

// Other Pokemon for wrong answers
const distractorPokemon = [
  'pikachu', 'charizard', 'blastoise', 'venusaur', 'gengar', 'machamp',
  'alakazam', 'golem', 'rapidash', 'magneton', 'farfetchd', 'doduo',
  'seel', 'grimer', 'shellder', 'gastly', 'onix', 'drowzee'
];

// Other Arabic letters for wrong answers
const distractorLetters = [
  'ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'و', 'ي'
];

export const QuizComponent = ({ lesson, onComplete, onBack }: QuizComponentProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);

  // Quiz questions
  const questions = [
    {
      type: 'pokemon-to-letter',
      question: `Which letter does ${lesson.pokemonName} start with?`,
      questionArabic: `بأي حرف يبدأ اسم ${lesson.pokemonName}؟`,
      correctAnswer: lesson.letter,
      options: [
        lesson.letter,
        ...distractorLetters.filter(l => l !== lesson.letter).slice(0, 3)
      ].sort(() => Math.random() - 0.5)
    },
    {
      type: 'letter-to-pokemon',
      question: `Which Pokemon starts with the letter ${lesson.letter}?`,
      questionArabic: `أي بوكيمون يبدأ بالحرف ${lesson.letter}؟`,
      correctAnswer: lesson.pokemonName,
      options: [
        lesson.pokemonName,
        ...distractorPokemon.filter(p => p !== lesson.pokemonName).slice(0, 3)
      ].sort(() => Math.random() - 0.5)
    },
    {
      type: 'find-letter',
      question: `Find the letter ${lesson.letter}`,
      questionArabic: `ابحث عن الحرف ${lesson.letter}`,
      correctAnswer: lesson.letter,
      options: [
        lesson.letter,
        ...distractorLetters.filter(l => l !== lesson.letter).slice(0, 3)
      ].sort(() => Math.random() - 0.5)
    }
  ];

  const currentQ = questions[currentQuestion];

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
    setShowResult(true);
    
    if (answer === currentQ.correctAnswer) {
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
    const passed = percentage >= 66; // Need 2/3 correct to pass

    return (
      <div className="min-h-screen p-4 flex items-center justify-center">
        <Card className="pokemon-card max-w-2xl w-full p-8 text-center">
          <div className="text-8xl mb-6">
            {passed ? '🎉' : '💪'}
          </div>
          
          <h2 className="text-4xl font-bold text-pokemon-blue mb-4">
            {passed ? 'أحسنت! Excellent!' : 'جيد! Good try!'}
          </h2>
          
          <div className="text-6xl font-bold text-pokemon-green mb-4">
            {score}/{questions.length}
          </div>
          
          <p className="text-xl text-pokemon-purple mb-6">
            {passed 
              ? 'You mastered the letter! / أتقنت الحرف!'
              : 'Keep practicing! / استمر في التدريب!'
            }
          </p>

          {/* Letter and Pokemon Review */}
          <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-6 rounded-2xl mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <h3 className="text-2xl font-bold text-pokemon-orange mb-2">Letter / الحرف</h3>
                <div className="arabic-letter text-pokemon-blue">
                  {lesson.letter}
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-pokemon-orange mb-2">Pokemon / البوكيمون</h3>
                <PokemonCard pokemonName={lesson.pokemonName} isPreview={true} />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!passed && (
              <Button
                onClick={handleQuizRestart}
                className="lesson-button"
              >
                Try Again / حاول مرة أخرى 🔄
              </Button>
            )}
            
            <Button
              onClick={onComplete}
              className="lesson-button bg-gradient-to-r from-green-500 to-green-600"
            >
              {passed ? 'Continue / متابعة' : 'Continue Anyway / متابعة على أي حال'} ✨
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
        <div className="flex items-center justify-between mb-6">
          <Button
            onClick={onBack}
            variant="outline"
            className="flex items-center gap-2 text-lg p-4 rounded-2xl"
          >
            <ArrowLeft className="w-6 h-6" />
            Back / رجوع
          </Button>
          
          <div className="text-center">
            <h1 className="text-3xl font-bold text-pokemon-blue">
              Quiz Time! / وقت الاختبار!
            </h1>
            <p className="text-lg text-pokemon-purple">
              Question {currentQuestion + 1} of {questions.length}
            </p>
          </div>
          
          <div className="text-right">
            <div className="text-2xl font-bold text-pokemon-green">
              Score: {score}/{questions.length}
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="bg-gray-200 rounded-full h-4">
            <div 
              className="bg-gradient-to-r from-pokemon-blue to-pokemon-purple h-4 rounded-full transition-all duration-500"
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <Card className="pokemon-card p-8 mb-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-pokemon-blue mb-2">
              {currentQ.question}
            </h2>
            <p className="text-2xl text-pokemon-purple mb-6 font-arabic">
              {currentQ.questionArabic}
            </p>

            {/* Show Pokemon for letter-to-pokemon questions */}
            {currentQ.type === 'letter-to-pokemon' && (
              <div className="mb-6">
                <div className="arabic-letter text-pokemon-blue bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-3xl p-6 inline-block border-4 border-pokemon-yellow">
                  {lesson.letter}
                </div>
              </div>
            )}
          </div>
        </Card>

        {/* Answer Options */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {currentQ.options.map((option, index) => {
            const isSelected = selectedAnswer === option;
            const isCorrect = option === currentQ.correctAnswer;
            
            return (
              <div key={index} className="relative">
                {currentQ.type === 'letter-to-pokemon' ? (
                  <PokemonCard
                    pokemonName={option}
                    onClick={() => !showResult && handleAnswerSelect(option)}
                    isCorrectAnswer={isCorrect}
                    showResult={showResult && isSelected}
                  />
                ) : (
                  <Card
                    className={`p-6 text-center cursor-pointer transition-all duration-300 border-4 ${
                      showResult && isSelected
                        ? isCorrect 
                          ? 'border-green-500 bg-green-50' 
                          : 'border-red-500 bg-red-50'
                        : 'border-pokemon-yellow hover:border-pokemon-blue hover:shadow-lg hover:scale-105'
                    }`}
                    onClick={() => !showResult && handleAnswerSelect(option)}
                  >
                    {showResult && isSelected && (
                      <div className={`text-4xl mb-2 ${isCorrect ? 'text-green-500' : 'text-red-500'}`}>
                        {isCorrect ? '✅' : '❌'}
                      </div>
                    )}
                    
                    <div className="arabic-letter text-pokemon-blue">
                      {option}
                    </div>
                  </Card>
                )}
              </div>
            );
          })}
        </div>

        {/* Result Message */}
        {showResult && (
          <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
            <div className={`text-6xl animate-celebration ${
              selectedAnswer === currentQ.correctAnswer ? 'text-green-500' : 'text-red-500'
            }`}>
              {selectedAnswer === currentQ.correctAnswer ? '🎉 صحيح!' : '💪 حاول مرة أخرى!'}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
