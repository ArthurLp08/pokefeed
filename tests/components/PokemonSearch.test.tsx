import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import PokemonSearch from "../../components/PokemonSearch";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

describe("PokemonSearch", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
    });
    it("should return the search result", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
                ok: true,
                json: async() => ({ id: 25,
                name: "pikachu",
                sprites: { other: { "official-artwork": { front_default: "x.png" } } },})
            })
        )
        const client = new QueryClient({
            defaultOptions: { queries: { retry: false } },
        });

        render(
        <QueryClientProvider client={client}>
            <PokemonSearch />
        </QueryClientProvider>
        );

        const user = userEvent.setup();
        await user.type(screen.getByRole("textbox"), "pikachu");
        
        expect(await screen.findByText(/pikachu/i)).toBeInTheDocument();
    })
    it("should return not found", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn().mockResolvedValue({
                ok: false
            })
        )
        const client = new QueryClient({
            defaultOptions: { queries: { retry: false } },
        });

        render(
        <QueryClientProvider client={client}>
            <PokemonSearch />
        </QueryClientProvider>
        );

        const user = userEvent.setup();
        await user.type(screen.getByRole("textbox"), "pika");
        
        expect(await screen.findByText(`Nenhum Pokémon encontrado para "pika".`)).toBeInTheDocument();
    })
})