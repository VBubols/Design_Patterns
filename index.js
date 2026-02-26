import { getPokemons_NoSingleton } from './clientNoSingleton.js'

const express = require('express')
const app = express()
const port = 3000

app.use(express.json());

app.post('/', )

app.listen(port, () => {
  console.log(`Servidor aberto na porta ${port}`)
})

await getPokemons_NoSingleton();