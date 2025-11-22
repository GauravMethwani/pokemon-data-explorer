"use client";

import { useEffect, useState } from "react";
import PokemonDetails from "./PokemonDetails";

export default function PokemonPage() {
  const [list, setList] = useState([]);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const limit = 10;

  const getPokemons = async () => {
    setLoading(true);
    const res = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${(page - 1) * limit}`
    );
    const data = await res.json();
    setList(data.results);
    setCount(Math.ceil(data.count / limit));
    setLoading(false);
  };

  useEffect(() => {
    getPokemons();
  }, [page]);

  return (
    <div className="min-h-screen p-6 bg-gradient-to-b from-gray-100 to-white">
      <h1 className="text-3xl font-bold text-center mb-8">Pokémon List</h1>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        
        {/* LEFT LIST */}
        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-lg border">
          <h2 className="text-lg font-semibold mb-4">Pokémon List</h2>

          {loading ? (
            <p className="text-center py-6">Loading...</p>
          ) : (
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="py-2">Sr.</th>
                  <th className="py-2">Pokémon Name</th>
                </tr>
              </thead>
              <tbody>
                {list.map((p, index) => (
                  <tr
                    key={p.name}
                    className="border-b cursor-pointer hover:bg-gray-50"
                    onClick={() => setSelected(p.name)}
                  >
                    <td className="py-2">{(page - 1) * limit + index + 1}</td>
                    <td className="py-2 text-blue-600 hover:underline capitalize">
                      {p.name}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* PAGINATION */}
          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="px-4 py-2 border rounded disabled:opacity-50"
            >
              Previous
            </button>
            <span>
              Page {page} / {count}
            </span>
            <button
              disabled={page === count}
              onClick={() => setPage(page + 1)}
              className="px-4 py-2 border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>

        {/* RIGHT DETAILS */}
        <PokemonDetails selected={selected} />
      </div>
    </div>
  );
}
