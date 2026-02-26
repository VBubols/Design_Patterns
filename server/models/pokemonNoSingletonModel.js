import { createClient } from "@supabase/supabase-js";

const url = "https://apqwjwvgvrtnguffqhji.supabase.co";
const chave =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFwcXdqd3ZndnJ0bmd1ZmZxaGppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIwNjAwMTQsImV4cCI6MjA4NzYzNjAxNH0.3LPcJuqCVosq1u1wble9GFeXr7YqaPr3g00Uxjx_GWI";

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
