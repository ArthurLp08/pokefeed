"use client";

import PokeFeed from "./PokeFeed";
import PokemonSearch from "./PokemonSearch";
import TypeFilter from "./TypeFilter";
import TypeList from "./TypeList";
import { useQueryState } from "nuqs";

export default function PokeBrowser() {
  const [type, setType] = useQueryState("");

  return (
    <>
      <PokemonSearch />
      <TypeFilter selected={type} onSelect={setType} />
      {type ? <TypeList type={type} /> : <PokeFeed />}
    </>
  );
}