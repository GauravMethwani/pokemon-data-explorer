import PokemonList from "../app/components/PokemonList";

export default function Home() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-4">Pokémon List</h1>
      <PokemonList />
    </main>
  );
}
