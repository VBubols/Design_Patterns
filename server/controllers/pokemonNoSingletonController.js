import salvarPokemonNoSingleton from "../models/pokemonNoSingletonModel.js";

const postPokemonNoSingleton = async function (req, res) {
  const { nome, elemento } = req.body;
  try {
    const newPokemon = await salvarPokemonNoSingleton(nome, elemento);

    return res
      .status(201)
      .json({ mensagem: "Registro criado com sucesso", Resultado: newPokemon });
  } catch (error) {
    console.error("Erro ao registrar pokemon: ", error.message); //para fins de debug
    return res.status(500).json({ erro: error.message });
  }
};

export default postPokemonNoSingleton;
