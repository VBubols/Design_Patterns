import supabase from "../../clientSupabase1.js";

const salvarPokemon = async function (nome_pokemon, elemento_pokemon) {
  const { data, error } = await supabase
    .from("pokemon")
    .insert([{ nome: nome_pokemon, elemento: elemento_pokemon }])
    .select();
  if (error) {
    throw new Error("Falha ao fazer inserção: " + error.message);
  }
  return data;
};

export default salvarPokemon;
