"use client";

import { useEffect, useState } from "react";

export default function PokemonDetails({ selected }) {
  const [details, setDetails] = useState(null);
  const [activeTab, setActiveTab] = useState("about");
  const [typeInfo, setTypeInfo] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!selected) return;

    setLoading(true);
    setActiveTab("about");
    setTypeInfo(null);

    fetch(`https://pokeapi.co/api/v2/pokemon/${selected}`)
      .then((res) => res.json())
      .then((data) => setDetails(data))
      .finally(() => setLoading(false));
  }, [selected]);

  const loadTypeInfo = async (url) => {
    const res = await fetch(url);
    const data = await res.json();

    setTypeInfo({
      moves: data.moves.length,
      games: data.game_indices.length,
    });

    setActiveTab("typeDetails");
  };

  if (!selected)
    return (
      <div className="bg-white p-6 rounded-xl shadow-lg border h-fit flex items-center justify-center w-full">
        <p className="text-gray-500 text-center text-sm">Select a Pokémon</p>
      </div>
    );

  if (loading)
    return (
      <div className="bg-white p-6 rounded-xl shadow-lg border h-fit flex items-center justify-center w-full">
        <p className="text-sm">Loading...</p>
      </div>
    );

  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg border w-full max-w-md mx-auto">
      {/* NAME + IMAGE */}
      <div className="text-center">
        <h2 className="text-lg sm:text-xl font-bold capitalize">{details?.name}</h2>
        <img
          src={details?.sprites.front_default}
          className="w-20 sm:w-24 mx-auto my-4"
        />
      </div>

      {/* TABS */}
      <div className="flex justify-between gap-2 sm:gap-4 border-b mb-4 text-xs sm:text-sm overflow-x-auto no-scrollbar">
        {["about", "types", "moves", "game"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-2 px-2 whitespace-nowrap ${
              activeTab === tab
                ? "border-b-2 border-blue-600 font-semibold text-blue-600"
                : "text-gray-600 hover:text-black"
            }`}
          >
            {tab.toUpperCase()}
          </button>
        ))}
      </div>

      {/* TAB CONTENT */}
      {activeTab === "about" && (
        <div className="text-sm sm:text-base">
          <p>
            <b>Height:</b> {details?.height}
          </p>
          <p>
            <b>Weight:</b> {details?.weight}
          </p>
          <p className="font-semibold mt-2">Abilities:</p>
          <ul className="list-disc ml-6">
            {details?.abilities.map((a) => (
              <li key={a.ability.name}>{a.ability.name}</li>
            ))}
          </ul>
        </div>
      )}

      {activeTab === "types" && (
        <div className="text-sm sm:text-base">
          <p className="font-semibold mb-2">Select Type:</p>
          {details?.types.map((t) => (
            <button
              key={t.type.name}
              className="block text-blue-600 underline mb-1"
              onClick={() => loadTypeInfo(t.type.url)}
            >
              {t.type.name}
            </button>
          ))}
        </div>
      )}

      {activeTab === "moves" && (
        <p className="text-sm sm:text-base">
          <b>Total Moves:</b> {details?.moves.length}
        </p>
      )}

      {activeTab === "game" && (
        <p className="text-sm sm:text-base">
          <b>Total Game Indices:</b> {details?.game_indices.length}
        </p>
      )}

      {activeTab === "typeDetails" && typeInfo && (
        <div className="text-sm sm:text-base">
          <h3 className="font-semibold mb-2">Type Details</h3>
          <p>
            <b>Moves:</b> {typeInfo.moves}
          </p>
          <p>
            <b>Game Indices:</b> {typeInfo.games}
          </p>
        </div>
      )}
    </div>
  );
}
