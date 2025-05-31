
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen = ({ onStart }: WelcomeScreenProps) => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="max-w-2xl mx-auto p-8 text-center bg-white bg-opacity-90 rounded-3xl shadow-2xl">
        {/* App Logo/Title */}
        <div className="mb-8">
          <div className="text-8xl mb-4 animate-bounce-gentle">📖</div>
          <h1 className="text-6xl font-bold text-pokemon-blue mb-4">
            بوكيمون العربية
          </h1>
          <h2 className="text-4xl font-bold text-pokemon-purple mb-2">
            Pokemon Arabic
          </h2>
          <p className="text-xl text-pokemon-blue">
            Learn Arabic letters with your favorite Pokemon!
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-pokemon-yellow to-pokemon-orange p-4 rounded-2xl">
            <div className="text-4xl mb-2">🔤</div>
            <h3 className="font-bold text-white">Letters</h3>
            <p className="text-sm text-white">Learn Arabic letters</p>
          </div>
          
          <div className="bg-gradient-to-br from-pokemon-blue to-pokemon-purple p-4 rounded-2xl">
            <div className="text-4xl mb-2">🎮</div>
            <h3 className="font-bold text-white">Games</h3>
            <p className="text-sm text-white">Fun interactive quizzes</p>
          </div>
          
          <div className="bg-gradient-to-br from-pokemon-green to-pokemon-blue p-4 rounded-2xl">
            <div className="text-4xl mb-2">🏆</div>
            <h3 className="font-bold text-white">Progress</h3>
            <p className="text-sm text-white">Track your learning</p>
          </div>
        </div>

        {/* Instructions for kids */}
        <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-6 rounded-2xl mb-8">
          <h3 className="text-2xl font-bold text-pokemon-purple mb-4">
            🌟 How to Play / كيف تلعب 🌟
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
            <div className="bg-white p-4 rounded-xl">
              <div className="text-2xl mb-2">👆</div>
              <p className="font-semibold">Touch and Learn</p>
              <p className="text-sm">Touch Pokemon to hear letters</p>
            </div>
            <div className="bg-white p-4 rounded-xl">
              <div className="text-2xl mb-2">🎯</div>
              <p className="font-semibold">Choose Correctly</p>
              <p className="text-sm">Pick the right letter or Pokemon</p>
            </div>
          </div>
        </div>

        {/* Start Button */}
        <Button 
          onClick={onStart}
          className="lesson-button text-2xl py-6 px-12 animate-pulse hover:animate-none"
        >
          🚀 ابدأ التعلم / Start Learning! 🚀
        </Button>
        
        {/* Age indicator */}
        <p className="mt-4 text-pokemon-blue font-semibold">
          👶 Perfect for ages 4+ / مناسب للأعمار ٤+
        </p>
      </Card>
    </div>
  );
};
