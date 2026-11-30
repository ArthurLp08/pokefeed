import { beforeEach, describe, expect, it } from "vitest";
import { useFavorites } from "../../store/useFavorites";

describe("useFavorites", () => {
    beforeEach(() => {
    useFavorites.setState({ favorites: [] });
    });

    it("should add the pokemon to favorite", () => {
        useFavorites.getState().toggle("pikachu")
        expect(useFavorites.getState().favorites).toEqual(["pikachu"])
    })
    it("should remove the pokemon from favorite", () => {
        useFavorites.setState({ favorites: ["pikachu"] });
        useFavorites.getState().toggle("pikachu")
        expect(useFavorites.getState().favorites).toEqual([])
    })
    
})