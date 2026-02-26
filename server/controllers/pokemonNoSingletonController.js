import {salvarPokemonNoSingleton, getAllPokemonInDataBaseNoSingleton} from "../models/pokemonNoSingletonModel.js";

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

const getAllPokemonNoSingleton = async function (req, res){
    try{
        const allPokemon = await getAllPokemonInDataBaseNoSingleton();
        
        return  res.status(200).json({mensagem : 'Registros retornaram com sucesso', Resultado : allPokemon });

    }catch(error){
        console.error('Erro ao buscar pokemons: ', error.message); //para fins de debug
        return res.status(500).json( { erro: error.message });
    };
};

export {postPokemonNoSingleton, getAllPokemonNoSingleton};
