"use client"

import { POKEMON_TYPES } from "@/lib/api"

type Props = {
    selected: string | null;
    onSelect: (type: string | null) => void;
}

export default function TypeFilter({ selected, onSelect }: Props) {
    return (
        <div className="mb-6 flex flex-wrap gap-2">
            <button
                onClick={() => onSelect(null)}
                className={`rounded-full border px-3 py-1 text-sm ${selected === null ? "bg-black text-white" : ""
                    }`}
            >
                Todos
            </button>

            {POKEMON_TYPES.map((type) => (
                <button
                    key={type}
                    onClick={() => onSelect(type)}
                    className={`rounded-full border px-3 py-1 text-sm capitalize ${selected === type ? "bg-black text-white" : ""
                        }`}
                >
                    {type}
                </button>
            ))}
        </div>
    )
}