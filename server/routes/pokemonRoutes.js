import express from "express";
const router = express.Router();
import postPokemon from "../controllers/pokemonController.js";

const pokemonSingletonRouter = router.post("/post", postPokemon);

export default pokemonSingletonRouter;
