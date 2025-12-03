import React from "react";
import { useState, useEffect, useCallback } from "react";

import { Button } from "@/components/ui/button";

import PokemonCard from "./components/PokemonCard";
import PokemonDetailModal from "./components/PokemonDetailModal";

import type { PokemonDetailResponse, PokemonListResponse } from "./types/pokemon";

import { INITIAL_URL } from "./constant";

export default function App() {
  const [pokemons, setPokemons] = useState<PokemonListResponse['results']>([]);
  const [nextUrl, setNextUrl] = useState<string | null>(INITIAL_URL);
  const [isLoading, setIsLoading] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPokemon, setSelectedPokemon] = useState<PokemonDetailResponse['id'] | null>(
    null
  );

  const fetchPokemonList = useCallback(async (url: string) => {
    setIsLoading(true);
    try {
      const listRes = await fetch(url);
      const listData: PokemonListResponse = await listRes.json();

      setPokemons((prev) => [...prev, ...listData.results]);
      setNextUrl(listData.next);
    } catch (error) {
      console.error("Error fetching Pokémon:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const fetching = setTimeout(
      () => (nextUrl === INITIAL_URL ? fetchPokemonList(nextUrl) : null),
      1000
    );

    return () => {
      clearTimeout(fetching);
    };
  }, [fetchPokemonList, nextUrl]);

  const handleLoadMore = () => {
    if (nextUrl) fetchPokemonList(nextUrl);
  };

  const handleShowDetail = (pokemonId: PokemonDetailResponse['id']) => {
    setSelectedPokemon(pokemonId);
    setIsModalOpen(true);
  };

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Pokémon List</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-6">
        {pokemons.map((p, index: number) => (
          <React.Fragment key={index}>
            <PokemonCard pokemonId={index+1} pokemonName={p.name} handleShowDetail={handleShowDetail} />
          </React.Fragment>
        ))}
      </div>

      {/* Load More Button */}
      <div className="flex justify-center mt-8">
        {isLoading && <p className="text-center">Loading more Pokémon...</p>}
        {nextUrl && !isLoading && (
          <Button onClick={handleLoadMore} disabled={isLoading}>
            Load More ({pokemons.length} loaded)
          </Button>
        )}
        {!nextUrl && (
          <p className="text-center text-gray-500">No more Pokémon to load!</p>
        )}
      </div>

      {/* Detail Modal */}
      <PokemonDetailModal
        pokemonId={selectedPokemon}
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </div>
  );
}
