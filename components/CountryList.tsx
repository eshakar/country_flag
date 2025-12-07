"use client";

import { useState } from "react";
import { Country } from "@/types/Country";
import SearchBox from "./SearchBox";

export default function CountryList({ countries }: { countries: Country[] }) {
  const [search, setSearch] = useState("");

  const filtered = countries.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <SearchBox value={search} onChange={setSearch} />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {filtered.map((country) => (
          <div
            key={country.code}
            className="border rounded p-4 flex items-center gap-3 shadow-sm"
          >
            <img
              src={country.flag_svg}
              alt={country.name}
              className="w-12 h-8 object-cover border"
            />
            <span className="font-medium">{country.name}</span>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-gray-500 mt-4">No countries found.</p>
      )}
    </div>
  );
}
