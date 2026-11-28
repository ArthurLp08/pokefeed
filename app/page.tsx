import PokeBrowser from "@/components/PokeBrowser";
import { Suspense } from "react";

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-6">PokeFeed</h1>
      <Suspense fallback={<p>Carregando...</p>}>
        <PokeBrowser />
      </Suspense>
    </main>
  );
}
