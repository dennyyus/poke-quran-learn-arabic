
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Volume2 } from 'lucide-react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
  const playWelcomeSound = () => {
    const utterance = new SpeechSynthesisUtterance('مرحبا بكم في تعلم الحروف العربية');
    utterance.lang = 'ar-SA';
    utterance.rate = 0.8;
    utterance.pitch = 1.1;
    
    const voices = speechSynthesis.getVoices();
    const arabicVoice = voices.find(voice => voice.lang.includes('ar'));
    if (arabicVoice) {
      utterance.voice = arabicVoice;
    }
    
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="max-w-2xl mx-auto p-6 md:p-8 text-center bg-white bg-opacity-90 rounded-3xl shadow-2xl">
        {/* App Logo/Title */}
        <div className="mb-4 md:mb-8">
          <div className="text-6xl md:text-8xl mb-4 animate-bounce-gentle">📖</div>
          <h1 className="text-4xl md:text-6xl font-bold text-pokemon-blue mb-4">
            Pokemon Arabic
          </h1>
          <p className="text-lg md:text-xl text-pokemon-blue">
            Learn Arabic letters with Pokemon!
          </p>
          
          {/* Audio Button */}
          <Button
            onClick={playWelcomeSound}
            variant="outline"
            className="mt-4 border-pokemon-blue text-pokemon-blue hover:bg-pokemon-blue hover:text-white"
          >
            <Volume2 className="w-5 h-5 mr-2" />
            Hear Welcome Message
          </Button>
        </div>

        {/* Start Button - Moved higher on mobile */}
        <div className="mb-4 md:mb-8">
          <Button 
            onClick={onStart}
            className="bg-pokemon-green hover:bg-green-600 text-white text-xl md:text-2xl py-4 md:py-6 px-8 md:px-12 rounded-2xl font-bold shadow-lg animate-pulse hover:animate-none w-full md:w-auto"
          >
            🚀 Start Learning! 🚀
          </Button>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-4 md:mb-6">
          <div className="bg-pokemon-yellow p-4 rounded-2xl">
            <div className="text-3xl md:text-4xl mb-2">🔤</div>
            <h3 className="font-bold text-white text-sm md:text-base">Letters</h3>
            <p className="text-xs md:text-sm text-white">Learn Arabic letters</p>
          </div>
          
          <div className="bg-pokemon-blue p-4 rounded-2xl">
            <div className="text-3xl md:text-4xl mb-2">🎮</div>
            <h3 className="font-bold text-white text-sm md:text-base">Games</h3>
            <p className="text-xs md:text-sm text-white">Fun interactive quizzes</p>
          </div>
          
          <div className="bg-pokemon-green p-4 rounded-2xl">
            <div className="text-3xl md:text-4xl mb-2">🏆</div>
            <h3 className="font-bold text-white text-sm md:text-base">Progress</h3>
            <p className="text-xs md:text-sm text-white">Track your learning</p>
          </div>
        </div>

        {/* Instructions for kids */}
        <div className="bg-pink-100 p-4 md:p-6 rounded-2xl mb-4 md:mb-6">
          <h3 className="text-xl md:text-2xl font-bold text-pokemon-purple mb-4">
            🌟 How to Play 🌟
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div className="bg-white p-4 rounded-xl">
              <div className="text-xl md:text-2xl mb-2">👆</div>
              <p className="font-semibold text-sm md:text-base">Touch and Learn</p>
              <p className="text-xs md:text-sm">Touch Pokemon to hear letters</p>
            </div>
            <div className="bg-white p-4 rounded-xl">
              <div className="text-xl md:text-2xl mb-2">🎯</div>
              <p className="font-semibold text-sm md:text-base">Choose Correctly</p>
              <p className="text-xs md:text-sm">Pick the right letter</p>
            </div>
          </div>
        </div>
        
        {/* Age indicator */}
        <p className="mt-2 text-pokemon-blue font-semibold text-sm md:text-base">
          👶 Perfect for ages 4+
        </p>
      </Card>
    </div>
  );
};
