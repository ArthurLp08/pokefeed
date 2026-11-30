"use client"

import { getTypeColor, POKEMON_TYPES } from "@/lib/api"

type Props = {
    selected: string | null;
    onSelect: (type: string | null) => void;
}

export default function TypeFilter({ selected, onSelect }: Props) {


    return (
        <div className="mb-6 flex flex-wrap gap-2">
            <button
                onClick={() => onSelect(null)}
                className={`rounded-full px-3 py-1 text-sm ${selected === null ? "bg-black text-white" : ""
                    }`}
            >
                Todos
            </button>

            {POKEMON_TYPES.map((type) => {
                const color = getTypeColor(type.toLowerCase())
                return (
                <button
                    key={type}
                    onClick={() => onSelect(type)}
                    className={`rounded-full px-3 py-1 text-sm capitalize ${selected === type ? "text-white" : ""
                        }`}
                        style={{backgroundColor: color}}
                >
                    {type}
                </button>
            )})}
        </div>
    )
}