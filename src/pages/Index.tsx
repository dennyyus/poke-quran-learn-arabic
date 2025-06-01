

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LessonComponent } from '@/components/LessonComponent';
import { PokemonCard } from '@/components/PokemonCard';
import { WelcomeScreen } from '@/components/WelcomeScreen';
import { CompletionCelebration } from '@/components/CompletionCelebration';
import { ArrowLeft } from 'lucide-react';

// Expanded Arabic alphabet with more Pokemon associations
const arabicLessons = [
  { letter: 'ا', name: 'Alif', pokemonName: 'alakazam', sound: 'أ', examples: ['أحمد', 'أسد', 'أرز'] },
  { letter: 'ب', name: 'Ba', pokemonName: 'bulbasaur', sound: 'ب', examples: ['بطة', 'بيت', 'بحر'] },
  { letter: 'ت', name: 'Ta', pokemonName: 'totodile', sound: 'ت', examples: ['تفاح', 'تمر', 'ترتيب'] },
  { letter: 'ث', name: 'Tha', pokemonName: 'tauros', sound: 'ث', examples: ['ثوب', 'ثلج', 'ثعلب'] },
  { letter: 'ج', name: 'Jim', pokemonName: 'jigglypuff', sound: 'ج', examples: ['جمل', 'جبل', 'جوز'] },
  { letter: 'ح', name: 'Ha', pokemonName: 'hitmonlee', sound: 'ح', examples: ['حصان', 'حليب', 'حديقة'] },
  { letter: 'خ', name: 'Kha', pokemonName: 'krabby', sound: 'خ', examples: ['خروف', 'خبز', 'خضار'] },
  { letter: 'د', name: 'Dal', pokemonName: 'diglett', sound: 'د', examples: ['دجاج', 'دب', 'دولاب'] },
  { letter: 'ذ', name: 'Dhal', pokemonName: 'dragonite', sound: 'ذ', examples: ['ذئب', 'ذهب', 'ذرة'] },
  { letter: 'ر', name: 'Ra', pokemonName: 'rapidash', sound: 'ر', examples: ['رز', 'رجل', 'ربيع'] },
  { letter: 'ز', name: 'Zayn', pokemonName: 'zubat', sound: 'ز', examples: ['زهرة', 'زيت', 'زرافة'] },
  { letter: 'س', name: 'Sin', pokemonName: 'squirtle', sound: 'س', examples: ['سمك', 'سيارة', 'سماء'] },
  { letter: 'ش', name: 'Shin', pokemonName: 'snorlax', sound: 'ش', examples: ['شمس', 'شجرة', 'شوكة'] },
  { letter: 'ص', name: 'Sad', pokemonName: 'sandslash', sound: 'ص', examples: ['صقر', 'صندوق', 'صابون'] },
  { letter: 'ض', name: 'Dad', pokemonName: 'crobat', sound: 'ض', examples: ['ضفدع', 'ضوء', 'ضرس'] },
  { letter: 'ط', name: 'Ta', pokemonName: 'tangela', sound: 'ط', examples: ['طائر', 'طاولة', 'طماطم'] },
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
    setCurrentScreen('lessons');
  };

  const handleBackToLessons = () => {
    setCurrentScreen('lessons');
  };

  const handleBackToWelcome = () => {
    setCurrentScreen('welcome');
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
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header with Back Button */}
        <div className="flex items-center justify-between mb-4 md:mb-8">
          <Button
            onClick={handleBackToWelcome}
            variant="outline"
            className="flex items-center gap-2 text-base md:text-lg p-3 md:p-4 rounded-2xl border border-gray-300 shadow-md hover:shadow-lg hover:border-blue-400 transition-all"
          >
            <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
            Back
          </Button>
          
          <div className="text-center">
            <h1 className="text-2xl md:text-4xl font-bold text-pokemon-blue mb-2 md:mb-4">
              Choose a letter & Pokemon
            </h1>
          </div>
          
          <div className="w-16 md:w-24"></div>
        </div>

        {/* Lesson Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 md:gap-4">
          {arabicLessons.map((lesson, index) => (
            <Card
              key={index}
              className="bg-white rounded-2xl shadow-md border border-gray-200 p-3 md:p-4 cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 hover:border-blue-400"
              onClick={() => handleLessonSelect(index)}
            >
              <div className="text-center">
                {/* Arabic Letter */}
                <div className="text-3xl md:text-4xl font-bold text-pokemon-blue mb-2 font-arabic">
                  {lesson.letter}
                </div>
                
                {/* Letter Name */}
                <h3 className="text-xs md:text-sm font-bold text-pokemon-purple mb-2">
                  {lesson.name}
                </h3>
                
                {/* Pokemon Preview */}
                <PokemonCard 
                  pokemonName={lesson.pokemonName} 
                  isPreview={true}
                />
              </div>
            </Card>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-6 md:mt-12 p-4 md:p-6 bg-white bg-opacity-70 rounded-3xl border border-gray-200 shadow-sm">
          <p className="text-sm md:text-lg text-pokemon-purple">
            🌟 Keep learning and catch all the letters! 🌟
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
