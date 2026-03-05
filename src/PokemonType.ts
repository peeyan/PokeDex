export interface Pokemon {
  id: number;
  name: string;
  types: string[];
  moves: { [key: string]: Move };
  color: string;
  imageUrl: string;
  rarity: string;
}

type Move = {
  name: string;
  type: string;
  power: number;
}