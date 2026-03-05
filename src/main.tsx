import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import PokemonCard from './PokemonCard.tsx'
import type { Pokemon } from "./PokemonType";

const samplePokemon: Pokemon = {
  id: 1,
  name: "ギャラドス",
  types: ["みず", "ひこう"],
  moves: {
    "はかいこうせん": { name: "はかいこうせん", type: "ノーマル", power: 120 },
    "ハイドロスプラッシュ": { name: "ハイドロスプラッシュ", type: "みず", power: 80 }
  },
  color: "#78C850",
  imageUrl: "/PokemonImg/ギャラドス.png",
  rarity: "Common"
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PokemonCard
      pokemon={samplePokemon}
    />
  </StrictMode>,
)
