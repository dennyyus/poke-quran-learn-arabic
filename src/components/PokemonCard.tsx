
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
    ${isPreview ? 'p-4' : 'p-6'} 
    bg-white rounded-2xl shadow-lg border-2 transition-all duration-300
    ${onClick ? 'cursor-pointer hover:shadow-xl hover:scale-105' : ''}
    ${showResult && isCorrectAnswer ? 'border-green-500 bg-green-50' : ''}
    ${showResult && !isCorrectAnswer ? 'border-red-500 bg-red-50' : ''}
    ${!showResult ? 'border-pokemon-yellow hover:border-pokemon-blue' : ''}
  `;

  if (loading) {
    return (
      <Card className={cardClasses} onClick={onClick}>
        <div className="text-center">
          <div className="w-32 h-32 mx-auto bg-gray-200 rounded-lg animate-pulse mb-4"></div>
          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
        </div>
      </Card>
    );
  }

  if (error || !pokemon) {
    return (
      <Card className={cardClasses} onClick={onClick}>
        <div className="text-center p-4">
          <div className="text-6xl mb-4">❓</div>
          <p className="text-pokemon-purple">Pokemon not found</p>
        </div>
      </Card>
    );
  }

  const imageUrl = pokemon.sprites.other['official-artwork'].front_default;

  return (
    <Card className={cardClasses} onClick={onClick}>
      <div className="text-center">
        {/* Result indicator */}
        {showResult && (
          <div className={`text-4xl mb-2 ${isCorrectAnswer ? 'text-green-500' : 'text-red-500'}`}>
            {isCorrectAnswer ? '✅' : '❌'}
          </div>
        )}
        
        {/* Pokemon Image */}
        <div className={`${isPreview ? 'w-24 h-24' : 'w-32 h-32'} mx-auto mb-4 relative`}>
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={pokemon.name}
              className="w-full h-full object-contain"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-gray-200 rounded-lg flex items-center justify-center">
              <span className="text-4xl">🔄</span>
            </div>
          )}
        </div>
        
        {/* Pokemon Name */}
        <h3 className={`font-bold text-pokemon-blue capitalize ${isPreview ? 'text-lg' : 'text-xl'}`}>
          {pokemon.name}
        </h3>
        
        {/* Pokemon ID */}
        <p className={`text-pokemon-purple ${isPreview ? 'text-sm' : 'text-base'}`}>
          #{pokemon.id.toString().padStart(3, '0')}
        </p>
      </div>
    </Card>
  );
};
