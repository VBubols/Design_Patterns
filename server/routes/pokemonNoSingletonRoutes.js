import express from "express";
const router = express.Router();
import { getAllPokemonNoSingleton, postPokemonNoSingleton } from "../controllers/pokemonNoSingletonController.js";

router.post("/post", postPokemonNoSingleton);

router.get("/get", getAllPokemonNoSingleton);

const pokemonNoSingletonRouter = router;

export default pokemonNoSingletonRouter;
