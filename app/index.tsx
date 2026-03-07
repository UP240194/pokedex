import { useEffect } from "react";
import { Text, View } from "react-native";
import React, {  useState } from "react";
import PokemonCard from "./components/PokemonCard";

export default function Index() {
  const [results, setResults] = useState <any[]> ([]);
  useEffect(()=>{
    console.log("entre en pantalla")
    getPokemons();
  }, []);

  const getPokemons = async () => {
    const URL = "https://pokeapi.co/api/v2/pokemon?limit=100000&offset=0"
    const response = await fetch(URL, {
      method: "GET",

    });
    console.log(response);
    const data = await response.json();
    console.log(data);
    setResults(data.results)
  };

  
  return (
   
    <View>
      {results.map((pokemon)=>(
        <PokemonCard key={pokemon.name} name={pokemon.name} url={pokemon.url} /> 
      ))}
    </View>
  );
}
