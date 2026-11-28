import PokeBrowser from "@/components/PokeBrowser";
import PokeFeed from "@/components/PokeFeed";
import PokemonSearch from "@/components/PokemonSearch";


export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-6">PokeFeed</h1>
      <PokeBrowser />
    </main>
  );
}
