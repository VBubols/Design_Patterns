import express from "express";
const router = express.Router();
import {postPokemon, getAllPokemon} from "../controllers/pokemonController.js";

router.post("/post", postPokemon);

router.get("/get", getAllPokemon);

const pokemonSingletonRouter = router;

export default pokemonSingletonRouter;
