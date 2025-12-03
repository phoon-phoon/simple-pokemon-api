export interface PokemonList {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null; // URL for the next page
  previous: string | null; // URL for the previous page
  results: PokemonList[];
}

export interface PokemonDetailResponse {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
  };
  types: { type: { name: string } }[];
  abilities: { ability: { name: string } }[];
}