"use client";

import React, { useState, useEffect } from "react";
import { useDebounce } from "../hooks/useDebounce";

export default function SearchBar({ onSearch }) {
  const [input, setInput] = useState("");
  const debouncedValue = useDebounce(input, 500);

  useEffect(() => {
    onSearch?.(debouncedValue);
  }, [debouncedValue, onSearch]);
  return (
    <>
      <div className="mb-5 text-black">
        <input
          type="search"
          placeholder="Search Data"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full border border-gray-700 rounded-2xl focus:ring-blue-200 outline-none px-4 py-2"
        />
        {input && (
          <button
            onClick={() => setInput("")}
            className="mt-3 text-sm text-gray-500 hover:text-gray-800 cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>
    </>
  );
}
