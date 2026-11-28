"use client";

import { useState } from "react";
import PokeFeed from "./PokeFeed";
import PokemonSearch from "./PokemonSearch";
import TypeFilter from "./TypeFilter";
import TypeList from "./TypeList";

export default function PokeBrowser() {
  const [type, setType] = useState<string | null>(null);

  return (
    <>
      <PokemonSearch />
      <TypeFilter selected={type} onSelect={setType} />
      {type ? <TypeList type={type} /> : <PokeFeed />}
    </>
  );
}