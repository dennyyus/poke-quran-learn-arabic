import { useState, useEffect } from 'react';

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
  dimmed?: boolean;
}

export const PokemonCard = ({
  pokemonName,
  isPreview = false,
  onClick,
  isCorrectAnswer,
  showResult = false,
  dimmed = false,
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

  const handleClick = () => {
    if (isPreview) return; // the wrapping lesson tile already handles navigation
    pronouncePokemonName();
    onClick?.();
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

  const frameSize = isPreview ? 'w-16 h-16' : 'w-28 h-28';
  const imageSize = isPreview ? 'w-12 h-12' : 'w-20 h-20';

  const resultRing = showResult && isCorrectAnswer ? 'ring-4 ring-accent' : '';

  if (loading) {
    return (
      <div className="text-center" onClick={handleClick}>
        <div className={`dex-circle ${frameSize} mx-auto animate-pulse`} />
      </div>
    );
  }

  if (error || !pokemon) {
    return (
      <div className="text-center" onClick={handleClick}>
        <div className={`dex-circle ${frameSize} mx-auto flex items-center justify-center text-2xl`}>
          ❓
        </div>
      </div>
    );
  }

  const imageUrl = pokemon.sprites.other['official-artwork'].front_default;

  return (
    <div className={!isPreview ? 'cursor-pointer' : ''} onClick={handleClick}>
      <div className={`text-center ${dimmed ? 'opacity-40 grayscale' : ''}`}>
        <div className={`dex-circle ${frameSize} ${resultRing} mx-auto flex items-center justify-center overflow-hidden`}>
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={pokemon.name}
              className={`${imageSize} object-contain relative z-[1]`}
              loading="lazy"
            />
          ) : (
            <span className="text-2xl relative z-[1]">🔄</span>
          )}
        </div>

        {!isPreview && (
          <>
            <h3 className="font-bold text-foreground capitalize mt-2 text-base">
              {pokemon.name}
            </h3>
            <p className="text-xs text-muted-foreground font-mono">
              #{pokemon.id.toString().padStart(3, '0')}
            </p>
          </>
        )}
      </div>
    </div>
  );
};
