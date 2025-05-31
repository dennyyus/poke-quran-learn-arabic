
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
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
    // Create speech synthesis for Arabic letter
    const utterance = new SpeechSynthesisUtterance(lesson.sound);
    utterance.lang = 'ar-SA'; // Arabic language
    utterance.rate = 0.7;
    utterance.pitch = 1.2;
    
    // Try to find Arabic voice, fallback to default
    const voices = speechSynthesis.getVoices();
    const arabicVoice = voices.find(voice => voice.lang.includes('ar'));
    if (arabicVoice) {
      utterance.voice = arabicVoice;
    }
    
    speechSynthesis.speak(utterance);
    
    // Visual feedback
    const button = document.getElementById('letter-sound-btn');
    if (button) {
      button.classList.add('animate-wiggle');
      setTimeout(() => {
        button.classList.remove('animate-wiggle');
      }, 1000);
    }
  };

  // Load voices when component mounts
  useEffect(() => {
    const loadVoices = () => {
      speechSynthesis.getVoices();
    };
    
    loadVoices();
    speechSynthesis.addEventListener('voiceschanged', loadVoices);
    
    return () => {
      speechSynthesis.removeEventListener('voiceschanged', loadVoices);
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
            <h1 className="text-2xl md:text-4xl font-bold text-pokemon-blue">
              Letter {lesson.name}
            </h1>
          </div>
          
          <div className="w-16 md:w-24"></div>
        </div>

        {step === 'intro' && (
          <div className="space-y-6 md:space-y-8">
            {/* Letter Introduction */}
            <Card className="bg-white border-4 border-pokemon-yellow rounded-3xl shadow-lg p-6 md:p-8 text-center">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-center">
                {/* Arabic Letter */}
                <div>
                  <h2 className="text-xl md:text-2xl font-bold text-pokemon-purple mb-4">
                    This is the letter:
                  </h2>
                  <button
                    id="letter-sound-btn"
                    onClick={playLetterSound}
                    className="arabic-letter text-pokemon-blue bg-yellow-100 rounded-3xl p-6 md:p-8 border-4 border-pokemon-yellow hover:scale-110 transition-all duration-300 cursor-pointer flex items-center justify-center gap-4"
                  >
                    {lesson.letter}
                    <Volume2 className="w-8 h-8 md:w-12 md:h-12 text-pokemon-blue" />
                  </button>
                  <p className="text-lg md:text-xl mt-4 text-pokemon-purple font-semibold">
                    Click to hear the sound!
                  </p>
                  <p className="text-base md:text-lg mt-2 text-gray-600">
                    Sound: {lesson.sound}
                  </p>
                </div>

                {/* Pokemon */}
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-pokemon-green mb-4">
                    Meet your Pokemon friend!
                  </h3>
                  <PokemonCard pokemonName={lesson.pokemonName} />
                  <p className="text-base md:text-lg mt-4 text-pokemon-blue font-semibold">
                    {lesson.pokemonName} starts with {lesson.letter}!
                  </p>
                </div>
              </div>
            </Card>

            {/* Examples Section */}
            <Card className="bg-white border-4 border-pokemon-yellow rounded-3xl shadow-lg p-4 md:p-6">
              <div className="text-center">
                <Button
                  onClick={() => setShowExamples(!showExamples)}
                  className="bg-pokemon-blue hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-2xl mb-4"
                >
                  {showExamples ? 'Hide Examples' : 'Show Examples'} 🔍
                </Button>
                
                {showExamples && (
                  <div className="animate-fade-in">
                    <h3 className="text-xl md:text-2xl font-bold text-pokemon-purple mb-4">
                      Words that start with {lesson.letter}
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {lesson.examples.map((example, index) => (
                        <div
                          key={index}
                          className="bg-blue-100 p-4 md:p-6 rounded-2xl border-2 border-pokemon-blue"
                        >
                          <div className="text-2xl md:text-3xl font-arabic font-bold text-pokemon-blue mb-2">
                            {example}
                          </div>
                          <div className="text-sm md:text-lg text-pokemon-purple">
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
                className="bg-pokemon-green hover:bg-green-600 text-white font-bold text-xl md:text-2xl py-4 md:py-6 px-8 md:px-12 rounded-2xl w-full md:w-auto"
              >
                Practice Time! 🎯
              </Button>
            </div>
          </div>
        )}

        {step === 'practice' && (
          <div className="space-y-6 md:space-y-8">
            {/* Practice Instructions */}
            <Card className="bg-white border-4 border-pokemon-yellow rounded-3xl shadow-lg p-6 md:p-8 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-pokemon-blue mb-4">
                🎯 Practice Time!
              </h2>
              <p className="text-lg md:text-xl text-pokemon-purple mb-6">
                Practice recognizing the letter {lesson.letter} and {lesson.pokemonName}!
              </p>
              
              {/* Practice Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {/* Letter Practice */}
                <div className="bg-yellow-100 p-4 md:p-6 rounded-2xl">
                  <h3 className="text-xl md:text-2xl font-bold text-pokemon-orange mb-4">
                    Trace the Letter
                  </h3>
                  <button
                    onClick={playLetterSound}
                    className="arabic-letter text-pokemon-blue bg-white rounded-2xl p-4 md:p-6 border-4 border-dashed border-pokemon-yellow cursor-pointer hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 mx-auto"
                  >
                    {lesson.letter}
                    <Volume2 className="w-6 h-6 md:w-8 md:h-8 text-pokemon-blue" />
                  </button>
                  <p className="text-base md:text-lg mt-4 text-pokemon-orange">
                    Click to hear the sound!
                  </p>
                </div>

                {/* Pokemon Practice */}
                <div className="bg-blue-100 p-4 md:p-6 rounded-2xl">
                  <h3 className="text-xl md:text-2xl font-bold text-pokemon-purple mb-4">
                    Remember the Pokemon
                  </h3>
                  <PokemonCard pokemonName={lesson.pokemonName} />
                  <p className="text-base md:text-lg mt-4 text-pokemon-purple">
                    Say the name out loud!
                  </p>
                </div>
              </div>
            </Card>

            {/* Ready for Quiz */}
            <div className="text-center">
              <Button
                onClick={handleNextStep}
                className="bg-pokemon-green hover:bg-green-600 text-white font-bold text-xl md:text-2xl py-4 md:py-6 px-8 md:px-12 rounded-2xl animate-pulse hover:animate-none w-full md:w-auto"
              >
                I'm Ready for the Quiz! 🏆
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
