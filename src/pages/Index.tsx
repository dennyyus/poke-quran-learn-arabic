
import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LessonComponent } from '@/components/LessonComponent';
import { PokemonCard } from '@/components/PokemonCard';
import { WelcomeScreen } from '@/components/WelcomeScreen';
import { CompletionCelebration } from '@/components/CompletionCelebration';

// Complete Arabic alphabet with Pokemon associations that match the letter sounds
const arabicLessons = [
  { letter: 'ا', name: 'Alif', pokemonName: 'alakazam', sound: 'أ', examples: ['أحمد', 'أسد', 'أرز'] },
  { letter: 'ب', name: 'Ba', pokemonName: 'bulbasaur', sound: 'ب', examples: ['بطة', 'بيت', 'بحر'] },
  { letter: 'ت', name: 'Ta', pokemonName: 'totodile', sound: 'ت', examples: ['تفاح', 'تمر', 'ترتيب'] },
  { letter: 'ث', name: 'Tha', pokemonName: 'throh', sound: 'ث', examples: ['ثوب', 'ثلج', 'ثعلب'] },
  { letter: 'ج', name: 'Jim', pokemonName: 'jigglypuff', sound: 'ج', examples: ['جمل', 'جبل', 'جوز'] },
  { letter: 'ح', name: 'Ha', pokemonName: 'hitmonlee', sound: 'ح', examples: ['حصان', 'حليب', 'حديقة'] },
  { letter: 'خ', name: 'Kha', pokemonName: 'krabby', sound: 'خ', examples: ['خروف', 'خبز', 'خضار'] },
  { letter: 'د', name: 'Dal', pokemonName: 'diglett', sound: 'د', examples: ['دجاج', 'دب', 'دولاب'] },
  { letter: 'ذ', name: 'Dhal', pokemonName: 'drowzee', sound: 'ذ', examples: ['ذئب', 'ذهب', 'ذرة'] },
  { letter: 'ر', name: 'Ra', pokemonName: 'rapidash', sound: 'ر', examples: ['رز', 'رجل', 'ربيع'] },
  { letter: 'ز', name: 'Zayn', pokemonName: 'zubat', sound: 'ز', examples: ['زهرة', 'زيت', 'زرافة'] },
  { letter: 'س', name: 'Sin', pokemonName: 'squirtle', sound: 'س', examples: ['سمك', 'سيارة', 'سماء'] },
  { letter: 'ش', name: 'Shin', pokemonName: 'snorlax', sound: 'ش', examples: ['شمس', 'شجرة', 'شوكة'] },
  { letter: 'ص', name: 'Sad', pokemonName: 'sandslash', sound: 'ص', examples: ['صقر', 'صندوق', 'صابون'] },
  { letter: 'ض', name: 'Dad', pokemonName: 'crobat', sound: 'ض', examples: ['ضفدع', 'ضوء', 'ضرس'] },
  { letter: 'ط', name: 'Ta', pokemonName: 'tauros', sound: 'ط', examples: ['طائر', 'طاولة', 'طماطم'] },
  { letter: 'ظ', name: 'Za', pokemonName: 'zapdos', sound: 'ظ', examples: ['ظل', 'ظهر', 'ظرف'] },
  { letter: 'ع', name: 'Ayn', pokemonName: 'eevee', sound: 'ع', examples: ['عين', 'عصفور', 'عنب'] },
  { letter: 'غ', name: 'Ghayn', pokemonName: 'gastly', sound: 'غ', examples: ['غراب', 'غزال', 'غيوم'] },
  { letter: 'ف', name: 'Fa', pokemonName: 'fearow', sound: 'ف', examples: ['فيل', 'فراشة', 'فول'] },
  { letter: 'ق', name: 'Qaf', pokemonName: 'quagsire', sound: 'ق', examples: ['قطة', 'قلم', 'قمر'] },
  { letter: 'ك', name: 'Kaf', pokemonName: 'kadabra', sound: 'ك', examples: ['كتاب', 'كلب', 'كرة'] },
  { letter: 'ل', name: 'Lam', pokemonName: 'lapras', sound: 'ل', examples: ['ليمون', 'لعبة', 'لحم'] },
  { letter: 'م', name: 'Mim', pokemonName: 'machamp', sound: 'م', examples: ['ماء', 'موز', 'مفتاح'] },
  { letter: 'ن', name: 'Nun', pokemonName: 'noctowl', sound: 'ن', examples: ['نار', 'نجمة', 'نمل'] },
  { letter: 'ه', name: 'Ha', pokemonName: 'hitmonchan', sound: 'ه', examples: ['هدية', 'هواء', 'هاتف'] },
  { letter: 'و', name: 'Waw', pokemonName: 'wartortle', sound: 'و', examples: ['ورد', 'ولد', 'وجه'] },
  { letter: 'ي', name: 'Ya', pokemonName: 'yanma', sound: 'ي', examples: ['يد', 'يوم', 'ياسمين'] }
];

const Index = () => {
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'lessons' | 'lesson' | 'celebration'>('welcome');
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);

  const handleStartLearning = () => {
    setCurrentScreen('lessons');
  };

  const handleLessonSelect = (index: number) => {
    setCurrentLessonIndex(index);
    setCurrentScreen('lesson');
  };

  const handleLessonComplete = () => {
    setShowCelebration(true);
    setTimeout(() => {
      setShowCelebration(false);
      if (currentLessonIndex + 1 < arabicLessons.length) {
        setCurrentLessonIndex(currentLessonIndex + 1);
        setCurrentScreen('lesson');
      } else {
        setCurrentScreen('celebration');
      }
    }, 3000);
  };

  const handleBackToLessons = () => {
    setCurrentScreen('lessons');
  };

  const handleRestart = () => {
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
        </div>

        {/* Lesson Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 md:gap-4">
          {arabicLessons.map((lesson, index) => (
            <Card
              key={index}
              className="bg-white border-4 border-pokemon-yellow rounded-3xl shadow-lg p-3 md:p-4 cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105"
              onClick={() => handleLessonSelect(index)}
            >
              <div className="text-center">
                {/* Arabic Letter */}
                <div className="text-4xl md:text-5xl font-bold text-pokemon-blue mb-2 font-arabic">
                  {lesson.letter}
                </div>
                
                {/* Letter Name */}
                <h3 className="text-sm md:text-lg font-bold text-pokemon-purple mb-2">
                  {lesson.name}
                </h3>
                
                {/* Pokemon Preview */}
                <PokemonCard 
                  pokemonName={lesson.pokemonName} 
                  isPreview={true}
                />
                
                {/* Start Button */}
                <Button className="bg-pokemon-blue hover:bg-blue-600 text-white font-bold py-1 md:py-2 px-2 md:px-4 rounded-2xl mt-2 w-full text-xs md:text-sm">
                  Start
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
