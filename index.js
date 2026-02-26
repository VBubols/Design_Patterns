//http://localhost:3000/pokemonSingleton/  url pra testar singleton
//http://localhost:3000/pokemonNoSingleton/  url pra testar não singleton

import express from "express";
import pokemonSingletonRouter from "./server/routes/pokemonRoutes.js";
import pokemonNoSingletonRouter from "./server/routes/pokemonNoSingletonRoutes.js";
const app = express();
const port = 3000;

app.use(express.json());

app.use("/pokemonSingleton", pokemonSingletonRouter);
app.use("/pokemonNoSingleton", pokemonNoSingletonRouter);

app.listen(port, () => {
  console.log(`Servidor aberto na porta ${port}`);
});
