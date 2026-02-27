import { createClient } from "@supabase/supabase-js";


  const salvarPokemonNoSingleton = async function (
  nome_pokemon,
  elemento_pokemon
) {
  const supabase = createClient(url, chave);
  const { data, error } = await supabase
    .from("pokemon")
    .insert([{ nome: nome_pokemon, elemento: elemento_pokemon }])
    .select();
  if (error) {
    throw new Error("Falha ao fazer inserção: " + error.message);
  }
  return data;
};

const getAllPokemonInDataBaseNoSingleton = async function(){
  const supabase = createClient(url, chave);
    const { data, error } = await supabase
        .from('pokemon')
        .select('*')
    if(error) {
        throw new Error('Falha ao fazer consulta: ' + error.message);
    }
    return data;
};

export {salvarPokemonNoSingleton, getAllPokemonInDataBaseNoSingleton};
