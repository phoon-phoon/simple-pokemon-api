import React, { useCallback, useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { getPokemonImage } from "@/constant";

import type { PokemonDetailResponse } from "@/types/pokemon";

interface PokemonDetailModalProps {
  pokemonId: PokemonDetailResponse['id'] | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const PokemonDetailModal: React.FC<PokemonDetailModalProps> = ({
  pokemonId,
  isOpen,
  onOpenChange,
}) => {
  const formatValue = (value: number, unit: "dm" | "hg") => {
    if (unit === "dm") return `${(value / 10).toFixed(1)} m`;
    if (unit === "hg") return `${(value / 10).toFixed(1)} kg`;
    return value;
  };

  const [pokemons, setPokemons] = useState<PokemonDetailResponse[]>([]);
  const [pokemon, setPokemon] = useState<PokemonDetailResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchPokemonDetail = useCallback(async (url: string): Promise<PokemonDetailResponse> => {
    setLoading(true);
    const res = await fetch(url);
    const data: PokemonDetailResponse = await res.json();

    setLoading(false);
    return data
  }, [])

  useEffect(() => {
    if (pokemonId) {
      const _pokemon = pokemons.find((p) => p.id === pokemonId);
      if (_pokemon) {
        setPokemon(_pokemon);
        return;
      }
      fetchPokemonDetail(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`).then(
        (data) => {
          setPokemons((prev) => [...prev, data])
          setPokemon(data)
        }
      );
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pokemonId]);

  if (!pokemon || loading) return null;

  return (
    <Dialog open={isOpen && !(!pokemon || loading)} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="text-2xl capitalize">
            {pokemon?.name} Details
          </DialogTitle>
          <DialogDescription>
            Detailed information about the #{pokemonId} Pokémon.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col items-center space-y-4">
          <img
            src={getPokemonImage(pokemon.id)}
            alt={pokemon?.name}
            className="w-32 h-32 object-contain bg-gray-100 rounded-full p-2 border"
          />

          <div className="text-left w-full space-y-2">
            <p>
              <strong>Height:</strong> {formatValue(pokemon?.height ?? 0, "dm")}
            </p>
            <p>
              <strong>Weight:</strong> {formatValue(pokemon?.weight ?? 0, "hg")}
            </p>
            <p>
              <strong>Types:</strong>
              <span className="capitalize ml-2">
                {pokemon?.types.map((t) => t.type.name).join(", ")}
              </span>
            </p>
            <p>
              <strong>Abilities:</strong>
              <span className="capitalize ml-2">
                {pokemon?.abilities.map((a) => a.ability.name).join(", ")}
              </span>
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PokemonDetailModal;
