
import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';

interface Pokemon {
  id: number;
  name: string;
  sprites: {
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
}

interface PokemonCardProps {
  pokemonName: string;
  isPreview?: boolean;
  onClick?: () => void;
  isCorrectAnswer?: boolean;
  showResult?: boolean;
}

export const PokemonCard = ({ 
  pokemonName, 
  isPreview = false, 
  onClick,
  isCorrectAnswer,
  showResult = false
}: PokemonCardProps) => {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const pronouncePokemonName = () => {
    const utterance = new SpeechSynthesisUtterance(pokemonName);
    utterance.lang = 'en-US';
    utterance.rate = 0.8;
    utterance.pitch = 1.1;
    speechSynthesis.speak(utterance);
  };

  const handleCardClick = () => {
    pronouncePokemonName();
    if (onClick) {
      onClick();
    }
  };

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        setError(false);
        
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName.toLowerCase()}`);
        
        if (!response.ok) {
          throw new Error('Pokemon not found');
        }
        
        const data = await response.json();
        setPokemon(data);
      } catch (err) {
        console.error('Error fetching Pokemon:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    if (pokemonName) {
      fetchPokemon();
    }
  }, [pokemonName]);

  const cardClasses = `
    ${isPreview ? 'p-3 md:p-4' : 'p-4 md:p-6'} 
    bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 relative cursor-pointer
    ${showResult && isCorrectAnswer ? 'border-green-500 bg-green-50' : ''}
    ${showResult && !isCorrectAnswer ? 'border-red-500 bg-red-50' : ''}
    ${!showResult ? 'border-pokemon-yellow hover:border-pokemon-blue hover:shadow-xl hover:scale-105' : ''}
  `;

  if (loading) {
    return (
      <Card className={cardClasses} onClick={handleCardClick}>
        <div className="text-center">
          <div className={`${isPreview ? 'w-20 h-20 md:w-24 md:h-24' : 'w-28 h-28 md:w-32 md:h-32'} mx-auto bg-gray-200 rounded-lg animate-pulse mb-4`}></div>
          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
        </div>
      </Card>
    );
  }

  if (error || !pokemon) {
    return (
      <Card className={cardClasses} onClick={handleCardClick}>
        <div className="text-center p-4">
          <div className="text-4xl md:text-6xl mb-4">❓</div>
          <p className="text-pokemon-purple text-sm md:text-base">Pokemon not found</p>
        </div>
      </Card>
    );
  }

  const imageUrl = pokemon.sprites.other['official-artwork'].front_default;

  return (
    <Card className={cardClasses} onClick={handleCardClick}>
      <div className="text-center">
        {/* Result indicator - positioned lower and smaller */}
        {showResult && (
          <div className={`absolute top-1 right-1 text-2xl md:text-3xl ${isCorrectAnswer ? 'text-green-500' : 'text-red-500'}`}>
            {isCorrectAnswer ? '✅' : '❌'}
          </div>
        )}
        
        {/* Pokemon Image */}
        <div className={`${isPreview ? 'w-20 h-20 md:w-24 md:h-24' : 'w-28 h-28 md:w-32 md:h-32'} mx-auto mb-2 md:mb-4 relative`}>
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={pokemon.name}
              className="w-full h-full object-contain"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-2xl md:text-4xl">🔄</span>
            </div>
          )}
        </div>
        
        {/* Pokemon Name */}
        <h3 className={`font-bold text-pokemon-blue capitalize ${isPreview ? 'text-sm md:text-lg' : 'text-base md:text-xl'}`}>
          {pokemon.name}
        </h3>
        
        {/* Pokemon ID */}
        <p className={`text-pokemon-purple ${isPreview ? 'text-xs md:text-sm' : 'text-sm md:text-base'}`}>
          #{pokemon.id.toString().padStart(3, '0')}
        </p>
      </div>
    </Card>
  );
};
