import React, { useRef, useState, useEffect } from "react";
import { Info } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Button } from "./ui/button";

import { getPokemonImage } from "@/constant";

import type { PokemonDetailResponse } from "@/types/pokemon";

interface PokemonCardProps {
  pokemonId: PokemonDetailResponse['id'];
  pokemonName: PokemonDetailResponse['name'];
  handleShowDetail: (pokemonId: PokemonDetailResponse['id']) => void;
}

const PokemonCard: React.FC<PokemonCardProps> = ({
  pokemonId,
  pokemonName,
  handleShowDetail,
}) => {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;

    let rafId: number | null = null;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => setVisible(entry.isIntersecting));
      },
      {
        root: null,
        rootMargin: "0px 0px -10% 0px",
        threshold: [0, 0.01, 0.25, 0.5, 1],
      }
    );

    io.observe(el);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, []);

  return (
    <Card
      ref={targetRef}
      className="w-full relative hover:shadow-lg transition-shadow h-[198px]"
    >
      {visible ? (
        <>
          <CardHeader className="flex flex-row items-start justify-between p-4 pb-0">
            <div className="space-y-1">
              <CardTitle className="capitalize text-lg">
                {pokemonName}
              </CardTitle>
              <CardDescription>ID: #{pokemonId}</CardDescription>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-blue-500 hover:text-blue-700"
              onClick={() => handleShowDetail(pokemonId)}
            >
              <Info className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="flex justify-center px-4 pb-4">
            <img
              src={getPokemonImage(pokemonId)}
              alt={pokemonName}
              className="w-24 h-24 object-contain"
            />
          </CardContent>
        </>
      ) : null}
    </Card>
  );
};

export default PokemonCard;
