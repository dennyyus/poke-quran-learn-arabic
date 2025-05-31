
import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { LessonComponent } from '@/components/LessonComponent';
import { PokemonCard } from '@/components/PokemonCard';
import { WelcomeScreen } from '@/components/WelcomeScreen';
import { CompletionCelebration } from '@/components/CompletionCelebration';

// Arabic letters with their Pokemon associations
const arabicLessons = [
  { 
    letter: 'ا', 
    name: 'Alif', 
    pokemonName: 'alakazam',
    sound: 'أ',
    examples: ['أحمد', 'أسد', 'أرز']
  },
  { 
    letter: 'ب', 
    name: 'Ba', 
    pokemonName: 'bulbasaur',
    sound: 'ب',
    examples: ['بطة', 'بيت', 'بحر']
  },
  { 
    letter: 'ت', 
    name: 'Ta', 
    pokemonName: 'totodile',
    sound: 'ت',
    examples: ['تفاح', 'تمر', 'ترتيب']
  },
  { 
    letter: 'ث', 
    name: 'Tha', 
    pokemonName: 'throh',
    sound: 'ث',
    examples: ['ثوب', 'ثلج', 'ثعلب']
  },
  { 
    letter: 'ج', 
    name: 'Jim', 
    pokemonName: 'jigglypuff',
    sound: 'ج',
    examples: ['جمل', 'جبل', 'جوز']
  },
  { 
    letter: 'ح', 
    name: 'Ha', 
    pokemonName: 'haunter',
    sound: 'ح',
    examples: ['حصان', 'حليب', 'حديقة']
  }
];

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'lessons' | 'lesson' | 'celebration'>('welcome');
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<number[]>([]);
  const [showCelebration, setShowCelebration] = useState(false);

  const progress = (completedLessons.length / arabicLessons.length) * 100;

  const handleStartLearning = () => {
    setCurrentScreen('lessons');
  };

  const handleLessonSelect = (index: number) => {
    setCurrentLessonIndex(index);
    setCurrentScreen('lesson');
  };

  const handleLessonComplete = () => {
    if (!completedLessons.includes(currentLessonIndex)) {
      setCompletedLessons([...completedLessons, currentLessonIndex]);
    }
    
    setShowCelebration(true);
    setTimeout(() => {
      setShowCelebration(false);
      if (completedLessons.length + 1 === arabicLessons.length) {
        setCurrentScreen('celebration');
      } else {
        setCurrentScreen('lessons');
      }
    }, 3000);
  };

  const handleBackToLessons = () => {
    setCurrentScreen('lessons');
  };

  const handleRestart = () => {
    setCompletedLessons([]);
    setCurrentLessonIndex(0);
    setCurrentScreen('welcome');
  };

  if (currentScreen === 'welcome') {
    return <WelcomeScreen onStart={handleStartLearning} />;
  }

  if (currentScreen === 'celebration') {
    return <CompletionCelebration onRestart={handleRestart} />;
  }

  if (currentScreen === 'lesson') {
    return (
      <div className="min-h-screen relative">
        <LessonComponent
          lesson={arabicLessons[currentLessonIndex]}
          onComplete={handleLessonComplete}
          onBack={handleBackToLessons}
        />
        {showCelebration && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-3xl p-6 md:p-8 text-center animate-celebration">
              <div className="text-5xl md:text-6xl mb-4">🎉</div>
              <h2 className="text-3xl md:text-4xl font-bold text-pokemon-yellow mb-2">Excellent!</h2>
              <p className="text-xl md:text-2xl text-pokemon-blue">Great job!</p>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6 md:mb-8">
          <h1 className="text-3xl md:text-5xl font-bold text-pokemon-blue mb-4">
            📖 Learn Letters 🔤
          </h1>
          <p className="text-lg md:text-2xl text-pokemon-purple font-semibold">
            Learn Arabic Letters with Pokemon!
          </p>
          
          {/* Progress Bar */}
          <div className="mt-4 md:mt-6 max-w-md mx-auto">
            <div className="flex justify-between items-center mb-2">
              <span className="text-base md:text-lg font-semibold">Progress</span>
              <span className="text-base md:text-lg font-bold text-pokemon-green">
                {completedLessons.length}/{arabicLessons.length}
              </span>
            </div>
            <Progress value={progress} className="h-3 md:h-4" />
          </div>
        </div>

        {/* Lesson Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {arabicLessons.map((lesson, index) => (
            <Card
              key={index}
              className={`bg-white border-4 border-pokemon-yellow rounded-3xl shadow-lg p-4 md:p-6 cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 relative ${
                completedLessons.includes(index) 
                  ? 'bg-green-100 border-green-400' 
                  : 'hover:bg-yellow-50'
              }`}
              onClick={() => handleLessonSelect(index)}
            >
              <div className="text-center">
                {/* Completion Badge */}
                {completedLessons.includes(index) && (
                  <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full w-6 h-6 md:w-8 md:h-8 flex items-center justify-center text-sm md:text-base">
                    ✓
                  </div>
                )}
                
                {/* Arabic Letter */}
                <div className="text-6xl md:text-7xl font-bold text-pokemon-blue mb-2 md:mb-4 font-arabic">
                  {lesson.letter}
                </div>
                
                {/* Letter Name */}
                <h3 className="text-xl md:text-2xl font-bold text-pokemon-purple mb-2 md:mb-4">
                  {lesson.name}
                </h3>
                
                {/* Pokemon Preview */}
                <PokemonCard 
                  pokemonName={lesson.pokemonName} 
                  isPreview={true}
                />
                
                {/* Start Button */}
                <Button className="bg-pokemon-blue hover:bg-blue-600 text-white font-bold py-2 md:py-3 px-4 md:px-6 rounded-2xl mt-3 md:mt-4 w-full text-sm md:text-base">
                  {completedLessons.includes(index) ? 'Repeat' : 'Start'}
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 md:mt-12 p-4 md:p-6 bg-white bg-opacity-70 rounded-3xl">
          <p className="text-base md:text-lg text-pokemon-purple">
            🌟 Keep learning and catch all the letters! 🌟
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
