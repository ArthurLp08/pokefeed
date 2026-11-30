import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FavoriteButton from "../../components/FavoriteButton"
import { useFavorites } from "@/store/useFavorites";

describe("favoriteButton", () => {
    beforeEach(() => {
        useFavorites.setState({ favorites: [] });
    });

    it("should favorite and change heart icon", async () => {
        const user = userEvent.setup();
        render(<FavoriteButton name="pikachu" />);
        
        expect(screen.getByRole("button")).toHaveTextContent("🤍");

        await user.click(screen.getByRole("button"));

        expect(screen.getByRole("button")).toHaveTextContent("❤️");
    })
    it("should unfavorite and change heart icon", async () => {
        useFavorites.setState({ favorites: ["pikachu"] });

        const user = userEvent.setup();
        render(<FavoriteButton name="pikachu" />);
        
        expect(screen.getByRole("button")).toHaveTextContent("❤️");

        await user.click(screen.getByRole("button"));

        expect(screen.getByRole("button")).toHaveTextContent("🤍");
    })
})
