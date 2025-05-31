
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { PokemonCard } from './PokemonCard';
import { QuizComponent } from './QuizComponent';
import { ArrowLeft } from 'lucide-react';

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
  const [step, setStep] = useState<'intro' | 'practice' | 'quiz'>('intro');
  const [showExamples, setShowExamples] = useState(false);

  const handleNextStep = () => {
    if (step === 'intro') {
      setStep('practice');
    } else if (step === 'practice') {
      setStep('quiz');
    }
  };

  const handleQuizComplete = () => {
    onComplete();
  };

  const playLetterSound = () => {
    // In a real app, you would use Web Speech API or audio files
    console.log(`Playing sound for letter: ${lesson.sound}`);
    
    // Simple visual feedback for now
    const button = document.getElementById('letter-sound-btn');
    if (button) {
      button.classList.add('animate-wiggle');
      setTimeout(() => {
        button.classList.remove('animate-wiggle');
      }, 1000);
    }
  };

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
            <h1 className="text-4xl font-bold text-pokemon-blue">
              Letter {lesson.name} - حرف {lesson.letter}
            </h1>
          </div>
          
          <div className="w-24"></div> {/* Spacer for centering */}
        </div>

        {step === 'intro' && (
          <div className="space-y-8">
            {/* Letter Introduction */}
            <Card className="pokemon-card text-center p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Arabic Letter */}
                <div>
                  <h2 className="text-2xl font-bold text-pokemon-purple mb-4">
                    This is the letter / هذا هو الحرف:
                  </h2>
                  <button
                    id="letter-sound-btn"
                    onClick={playLetterSound}
                    className="arabic-letter text-pokemon-blue bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-3xl p-8 border-4 border-pokemon-yellow hover:scale-110 transition-all duration-300 cursor-pointer"
                  >
                    {lesson.letter}
                  </button>
                  <p className="text-xl mt-4 text-pokemon-purple font-semibold">
                    Click to hear the sound! / اضغط لسماع الصوت!
                  </p>
                  <p className="text-lg mt-2 text-gray-600">
                    Sound: {lesson.sound}
                  </p>
                </div>

                {/* Pokemon */}
                <div>
                  <h3 className="text-2xl font-bold text-pokemon-green mb-4">
                    Meet your Pokemon friend! / تعرف على صديقك البوكيمون!
                  </h3>
                  <PokemonCard pokemonName={lesson.pokemonName} />
                  <p className="text-lg mt-4 text-pokemon-blue font-semibold">
                    {lesson.pokemonName} starts with {lesson.letter}!
                  </p>
                </div>
              </div>
            </Card>

            {/* Examples Section */}
            <Card className="pokemon-card p-6">
              <div className="text-center">
                <Button
                  onClick={() => setShowExamples(!showExamples)}
                  className="lesson-button mb-4"
                >
                  {showExamples ? 'Hide Examples / إخفاء الأمثلة' : 'Show Examples / عرض الأمثلة'} 🔍
                </Button>
                
                {showExamples && (
                  <div className="animate-fade-in">
                    <h3 className="text-2xl font-bold text-pokemon-purple mb-4">
                      Words that start with {lesson.letter} / كلمات تبدأ بحرف {lesson.letter}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {lesson.examples.map((example, index) => (
                        <div
                          key={index}
                          className="bg-gradient-to-br from-blue-100 to-purple-100 p-6 rounded-2xl border-2 border-pokemon-blue"
                        >
                          <div className="text-3xl font-arabic font-bold text-pokemon-blue mb-2">
                            {example}
                          </div>
                          <div className="text-lg text-pokemon-purple">
                            Starts with {lesson.letter}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {/* Next Button */}
            <div className="text-center">
              <Button
                onClick={handleNextStep}
                className="lesson-button text-2xl py-6 px-12"
              >
                Practice Time! / وقت التدريب! 🎯
              </Button>
            </div>
          </div>
        )}

        {step === 'practice' && (
          <div className="space-y-8">
            {/* Practice Instructions */}
            <Card className="pokemon-card text-center p-8">
              <h2 className="text-3xl font-bold text-pokemon-blue mb-4">
                🎯 Practice Time! / وقت التدريب!
              </h2>
              <p className="text-xl text-pokemon-purple mb-6">
                Practice recognizing the letter {lesson.letter} and {lesson.pokemonName}!
              </p>
              
              {/* Practice Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Letter Practice */}
                <div className="bg-gradient-to-br from-yellow-100 to-orange-100 p-6 rounded-2xl">
                  <h3 className="text-2xl font-bold text-pokemon-orange mb-4">
                    Trace the Letter / تتبع الحرف
                  </h3>
                  <div className="arabic-letter text-pokemon-blue bg-white rounded-2xl p-6 border-4 border-dashed border-pokemon-yellow">
                    {lesson.letter}
                  </div>
                  <p className="text-lg mt-4 text-pokemon-orange">
                    Practice writing in the air! / تدرب على الكتابة في الهواء!
                  </p>
                </div>

                {/* Pokemon Practice */}
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-6 rounded-2xl">
                  <h3 className="text-2xl font-bold text-pokemon-purple mb-4">
                    Remember the Pokemon / تذكر البوكيمون
                  </h3>
                  <PokemonCard pokemonName={lesson.pokemonName} />
                  <p className="text-lg mt-4 text-pokemon-purple">
                    Say the name out loud! / قل الاسم بصوت عالٍ!
                  </p>
                </div>
              </div>
            </Card>

            {/* Ready for Quiz */}
            <div className="text-center">
              <Button
                onClick={handleNextStep}
                className="lesson-button text-2xl py-6 px-12 animate-pulse hover:animate-none"
              >
                I'm Ready for the Quiz! / أنا مستعد للاختبار! 🏆
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
