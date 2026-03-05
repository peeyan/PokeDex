import { useState } from 'react';

interface Pokemon {
  id: number;
  name: string;
  types: string[];
  moves: { [key: string]: move };
  color: string;
  imageUrl: string;
  rarity: string;
}

type move = {
  name: string;
  type: string;
  power: number;
}

const samplePokemon: Pokemon = {
  id: 1,
  name: "ギャラドス",
  types: ["みず", "ひこう"],
  moves: {
    "はかいこうせん": { name: "はかいこうせん", type: "ノーマル", power: 120 },
    "ハイドロスプラッシュ": { name: "ハイドロスプラッシュ", type: "みず", power: 80 }
  },
  color: "#78C850",
  imageUrl: "../public/PokemonImg/ギャラドス.png",
  rarity: "Common"
};

const PokemonCard = () => {
  const [_isHovered, setIsHovered] = useState(false);

  return (
    <div>
      <h2>Pokemon Card</h2>
      <p>This is a Pokemon card component.</p>
      <div
        className="pokemon-card"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <img src={samplePokemon.imageUrl} alt={samplePokemon.name} />
        <h3>{samplePokemon.name}</h3>
        <p>Types: {samplePokemon.types.join(", ")}</p>
        <div className="pokemon-details">
          <h4>Moves:</h4>
          <ul>
            {Object.values(samplePokemon.moves).map((move) => (
              <li key={move.name}>
                {move.name} (Type: {move.type}, Power: {move.power})
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default PokemonCard;