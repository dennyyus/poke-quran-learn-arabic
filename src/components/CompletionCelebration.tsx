
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useState, useEffect } from 'react';

interface CompletionCelebrationProps {
  onRestart: () => void;
}

export const CompletionCelebration = ({ onRestart }: CompletionCelebrationProps) => {
  const [showFireworks, setShowFireworks] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowFireworks(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-400 via-pink-400 to-yellow-400 animate-pulse"></div>
      
      {/* Fireworks Effect */}
      {showFireworks && (
        <>
          <div className="absolute top-1/4 left-1/4 text-6xl animate-bounce">🎆</div>
          <div className="absolute top-1/3 right-1/4 text-6xl animate-bounce delay-300">🎇</div>
          <div className="absolute bottom-1/3 left-1/3 text-6xl animate-bounce delay-500">✨</div>
          <div className="absolute bottom-1/4 right-1/3 text-6xl animate-bounce delay-700">🌟</div>
        </>
      )}

      <Card className="max-w-3xl mx-auto p-12 text-center bg-white bg-opacity-95 rounded-3xl shadow-2xl relative z-10">
        {/* Trophy and Title */}
        <div className="text-8xl mb-6 animate-celebration">🏆</div>
        
        <h1 className="text-6xl font-bold text-pokemon-yellow mb-4 animate-celebration">
          مبروك!
        </h1>
        
        <h2 className="text-5xl font-bold text-pokemon-blue mb-6">
          Congratulations!
        </h2>
        
        <p className="text-2xl text-pokemon-purple mb-8">
          You've completed all the Arabic letters! / لقد أكملت جميع الحروف العربية!
        </p>

        {/* Achievement Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-pokemon-yellow to-pokemon-orange p-6 rounded-2xl">
            <div className="text-4xl mb-2">📚</div>
            <h3 className="font-bold text-white text-xl">Letters Learned</h3>
            <p className="text-3xl font-bold text-white">6</p>
          </div>
          
          <div className="bg-gradient-to-br from-pokemon-blue to-pokemon-purple p-6 rounded-2xl">
            <div className="text-4xl mb-2">🎮</div>
            <h3 className="font-bold text-white text-xl">Quizzes Completed</h3>
            <p className="text-3xl font-bold text-white">6</p>
          </div>
          
          <div className="bg-gradient-to-br from-pokemon-green to-pokemon-blue p-6 rounded-2xl">
            <div className="text-4xl mb-2">⭐</div>
            <h3 className="font-bold text-white text-xl">Pokemon Met</h3>
            <p className="text-3xl font-bold text-white">6</p>
          </div>
        </div>

        {/* Achievement Message */}
        <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-6 rounded-2xl mb-8">
          <h3 className="text-3xl font-bold text-pokemon-purple mb-4">
            🌟 You Are Amazing! / أنت رائع! 🌟
          </h3>
          <p className="text-lg text-pokemon-blue">
            You've learned the first 6 letters of the Arabic alphabet with the help of your Pokemon friends!
            <br />
            <span className="font-arabic text-xl">
              لقد تعلمت أول ٦ أحرف من الأبجدية العربية بمساعدة أصدقائك البوكيمون!
            </span>
          </p>
        </div>

        {/* Certificate */}
        <div className="bg-gradient-to-br from-yellow-200 to-yellow-300 p-6 rounded-2xl border-4 border-pokemon-yellow mb-8">
          <div className="text-4xl mb-4">📜</div>
          <h3 className="text-2xl font-bold text-pokemon-blue mb-2">
            Certificate of Achievement
          </h3>
          <p className="text-lg text-pokemon-purple">
            This certifies that you have successfully completed the Pokemon Arabic Letters course!
          </p>
          <div className="mt-4 text-sm text-gray-600">
            🗓️ Completed today • 📊 Grade: Excellent
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={onRestart}
            className="lesson-button text-xl py-6 px-8"
          >
            🔄 Play Again / العب مرة أخرى
          </Button>
          
          <Button
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold py-6 px-8 rounded-2xl text-xl shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
            onClick={() => {
              // In a real app, this would share or download certificate
              alert('Certificate saved! / تم حفظ الشهادة!');
            }}
          >
            💾 Save Certificate / احفظ الشهادة
          </Button>
        </div>

        {/* Fun Message for Kids */}
        <div className="mt-8 p-4 bg-gradient-to-r from-blue-100 to-green-100 rounded-2xl">
          <p className="text-lg text-pokemon-blue font-semibold">
            🎨 Keep practicing your letters and maybe you'll catch them all! 
            <br />
            <span className="font-arabic">استمر في تدريب حروفك وربما ستجمعها كلها!</span>
          </p>
        </div>
      </Card>
    </div>
  );
};
