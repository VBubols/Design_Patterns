import express from "express";
const router = express.Router();
import postPokemonNoSingleton from "../controllers/pokemonNoSingletonController.js";

const pokemonNoSingletonRouter = router.post("/post", postPokemonNoSingleton);

export default pokemonNoSingletonRouter;
