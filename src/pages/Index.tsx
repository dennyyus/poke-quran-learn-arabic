import { useState } from 'react';
import { LessonComponent } from '@/components/LessonComponent';
import { PokemonCard } from '@/components/PokemonCard';
import { WelcomeScreen } from '@/components/WelcomeScreen';
import { CompletionCelebration } from '@/components/CompletionCelebration';
import { ArrowLeft } from 'lucide-react';
import { caughtCount, isCaught } from '@/lib/progress';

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
  const [, forceRefresh] = useState(0);

  const handleStartLearning = () => {
    setCurrentScreen('lessons');
  };

  const handleLessonSelect = (index: number) => {
    setCurrentLessonIndex(index);
    setCurrentScreen('lesson');
  };

  const handleLessonComplete = () => {
    forceRefresh(n => n + 1);
    if (caughtCount() >= arabicLessons.length) {
      setCurrentScreen('celebration');
    } else {
      setCurrentScreen('lessons');
    }
  };

  const handleBackToLessons = () => {
    setCurrentScreen('lessons');
  };

  const handleBackToWelcome = () => {
    setCurrentScreen('welcome');
  };

  const handleRestart = () => {
    setCurrentLessonIndex(0);
    setCurrentScreen('lessons');
  };

  if (currentScreen === 'welcome') {
    return <WelcomeScreen onStart={handleStartLearning} />;
  }

  if (currentScreen === 'celebration') {
    return <CompletionCelebration totalLetters={arabicLessons.length} onRestart={handleRestart} />;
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

  const caught = caughtCount();

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={handleBackToWelcome}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          <h1 className="text-2xl font-bold text-foreground">Choose a letter</h1>

          <div className="text-sm font-semibold text-accent tabular-nums">
            {caught}/{arabicLessons.length} caught
          </div>
        </div>

        {/* Lesson Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
          {arabicLessons.map((lesson, index) => {
            const caughtLetter = isCaught(lesson.letter);
            return (
              <button
                key={index}
                onClick={() => handleLessonSelect(index)}
                className={`rounded-2xl p-3 text-center transition-all duration-200 hover:scale-105 active:scale-95 ${
                  caughtLetter
                    ? 'bg-card border-2 border-accent shadow-[0_0_14px_-2px_oklch(0.82_0.15_85_/_0.5)]'
                    : 'bg-card border border-border'
                }`}
              >
                <div className="text-2xl font-bold text-foreground font-arabic mb-1">
                  {lesson.letter}
                </div>
                <p className="text-[11px] font-semibold text-muted-foreground mb-2">
                  {lesson.name}
                </p>
                <PokemonCard pokemonName={lesson.pokemonName} isPreview dimmed={!caughtLetter} />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Index;
