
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
  const [step, setStep] = useState<'practice' | 'quiz'>('practice');
  const [voicesLoaded, setVoicesLoaded] = useState(false);

  const handleNextStep = () => {
    if (step === 'practice') {
      setStep('quiz');
    }
  };

  const handleQuizComplete = () => {
    onComplete();
  };

  const playLetterSound = () => {
    // Cancel any existing speech
    speechSynthesis.cancel();
    
    // Create speech synthesis for Arabic letter
    const utterance = new SpeechSynthesisUtterance(lesson.sound);
    utterance.lang = 'ar-SA'; // Arabic language
    utterance.rate = 0.6;
    utterance.pitch = 1.1;
    utterance.volume = 1.0;
    
    // Try to find Arabic voice, fallback to default
    const voices = speechSynthesis.getVoices();
    const arabicVoice = voices.find(voice => 
      voice.lang.includes('ar') || 
      voice.name.toLowerCase().includes('arabic')
    );
    
    if (arabicVoice) {
      utterance.voice = arabicVoice;
    }
    
    // Visual feedback
    const button = document.getElementById('letter-sound-btn');
    if (button) {
      button.classList.add('animate-pulse');
      setTimeout(() => {
        button.classList.remove('animate-pulse');
      }, 1500);
    }
    
    // Error handling
    utterance.onerror = (event) => {
      console.log('Speech synthesis error:', event);
    };
    
    utterance.onend = () => {
      console.log('Speech synthesis completed');
    };
    
    // Speak the letter
    speechSynthesis.speak(utterance);
  };

  // Load voices when component mounts
  useEffect(() => {
    const loadVoices = () => {
      const voices = speechSynthesis.getVoices();
      if (voices.length > 0) {
        setVoicesLoaded(true);
      }
    };
    
    // Load voices immediately if available
    loadVoices();
    
    // Listen for voices changed event
    speechSynthesis.addEventListener('voiceschanged', loadVoices);
    
    // Cleanup
    return () => {
      speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      speechSynthesis.cancel();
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
            className="flex items-center gap-2 text-base md:text-lg p-3 md:p-4 rounded-2xl border-2 border-gray-300 hover:border-pokemon-blue hover:bg-pokemon-blue hover:text-white transition-all"
          >
            <ArrowLeft className="w-5 h-5 md:w-6 md:h-6" />
            Back
          </Button>
          
          <div className="text-center">
            <h1 className="text-2xl md:text-4xl font-bold text-pokemon-blue">
              Practice Time!
            </h1>
          </div>
          
          <div className="w-16 md:w-24"></div>
        </div>

        <div className="space-y-6 md:space-y-8">
          {/* Practice Instructions */}
          <Card className="bg-white rounded-3xl shadow-lg p-6 md:p-8 text-center border border-gray-200">
            <h2 className="text-2xl md:text-3xl font-bold text-pokemon-blue mb-4">
              🎯 Practice with {lesson.name}!
            </h2>
            <p className="text-lg md:text-xl text-pokemon-purple mb-6">
              Practice recognizing the letter {lesson.letter} and {lesson.pokemonName}!
            </p>
            
            {/* Practice Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {/* Letter Practice */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-100 p-6 md:p-8 rounded-2xl border border-blue-200">
                <h3 className="text-xl md:text-2xl font-bold text-pokemon-blue mb-4">
                  Trace the Letter
                </h3>
                <button
                  id="letter-sound-btn"
                  onClick={playLetterSound}
                  className="arabic-letter text-pokemon-blue bg-white rounded-2xl p-6 md:p-8 border-2 border-pokemon-blue cursor-pointer hover:scale-105 hover:bg-blue-50 transition-all duration-300 flex items-center justify-center gap-3 mx-auto shadow-md active:scale-95"
                  disabled={!voicesLoaded}
                >
                  <span className="text-6xl md:text-7xl font-bold">{lesson.letter}</span>
                  <Volume2 className="w-8 h-8 md:w-10 md:h-10 text-pokemon-blue" />
                </button>
                <p className="text-base md:text-lg mt-4 text-pokemon-blue font-medium">
                  Click to hear the sound!
                </p>
              </div>

              {/* Pokemon Practice */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 md:p-8 rounded-2xl border border-green-200">
                <h3 className="text-xl md:text-2xl font-bold text-pokemon-green mb-4">
                  Remember the Pokemon
                </h3>
                <div className="transform hover:scale-105 transition-transform">
                  <PokemonCard pokemonName={lesson.pokemonName} />
                </div>
                <p className="text-base md:text-lg mt-4 text-pokemon-green font-medium">
                  Say the name out loud!
                </p>
              </div>
            </div>
          </Card>

          {/* Ready for Quiz - Moved higher */}
          <div className="text-center">
            <Button
              onClick={handleNextStep}
              className="bg-pokemon-green hover:bg-green-600 text-white font-bold text-xl md:text-2xl py-4 md:py-6 px-8 md:px-12 rounded-2xl animate-pulse hover:animate-none w-full md:w-auto shadow-lg hover:shadow-xl transition-all"
            >
              I'm Ready for the Quiz! 🏆
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
