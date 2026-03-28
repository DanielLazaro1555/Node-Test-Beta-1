// index.js

const nombre = process.argv[2]; // node index.js pikachu

if (!nombre) {
  console.log("Uso: node index.js <nombre-pokemon>");
  process.exit(1);
}

async function buscarPokemon(nombre) {
  try {
    // ✅ Este fetch nativo funciona perfecto en tu Node v22
    const res = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`,
    );

    if (!res.ok) throw new Error("Pokémon no encontrado");

    const data = await res.json();
    console.log(`\n🔍 ${data.name.toUpperCase()}`);
    console.log(`⚖️ Peso: ${data.weight} kg`);
    console.log(`🔥 Tipos: ${data.types.map((t) => t.type.name).join(", ")}`);
  } catch (error) {
    console.error("❌", error.message);
  }
}

buscarPokemon(nombre);
