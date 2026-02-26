import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "'https://apqwjwvgvrtnguffqhji.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFwcXdqd3ZndnJ0bmd1ZmZxaGppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIwNjAwMTQsImV4cCI6MjA4NzYzNjAxNH0.3LPcJuqCVosq1u1wble9GFeXr7YqaPr3g00Uxjx_GWI";

// GET
export async function getPokemons_NoSingleton() {
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  const { data, error } = await supabase
    .from("pokemon")
    .select("*")
    .order("id_pokemon");

  if (error) return console.error(error);
  console.log("GET:", data);
}

// POST (integra com PokeAPI)
export async function addPokemon_NoSingleton(nome) {
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`);
  const data = await response.json();

  const elemento = data.types[0].type.name;

  const { error } = await supabase.from("pokemon").insert({
    nome: data.name,
    elemento: elemento
  });

  if (error) return console.error(error);
  console.log("POST:", data.name);
}

// UPDATE
export async function updatePokemon_NoSingleton(id_pokemon, novoNome) {
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  const { error } = await supabase
    .from("pokemon")
    .update({ nome: novoNome })
    .eq("id_pokemon", id_pokemon);

  if (error) return console.error(error);
  console.log("UPDATE:", id_pokemon);
}

// DELETE
export async function deletePokemon_NoSingleton(id_pokemon) {
  const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  const { error } = await supabase
    .from("pokemon")
    .delete()
    .eq("id_pokemon", id_pokemon);

  if (error) return console.error(error);
  console.log("DELETE:", id_pokemon);
}