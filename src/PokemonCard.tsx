import type { Pokemon } from "./PokemonType";
const PokemonCard = ({pokemon}:{pokemon:Pokemon}) => {

  return (
    <div>
      <h2>Pokemon Card</h2>
      <p>This is a Pokemon card component.</p>
      <div className="pokemon-card">
        <img src={pokemon.imageUrl} alt={pokemon.name} />
        <h3>{pokemon.name}</h3>
        <p>Types: {pokemon.types.join(", ")}</p>
        <div className="pokemon-details">
          <h4>Moves:</h4>
          <ul>
            {Object.values(pokemon.moves).map((move) => (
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