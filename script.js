const BASE_URL = "https://pokeapi.co/api/v2"; // base URL

// Group 1

// Get Squirtle's name and base experience
async function fetchSquirtleData() {
  const response = await fetch(`${BASE_URL}/pokemon/squirtle`);
  const data = await response.json();
  console.log("Squirtle:", data.name);
  console.log("Base Experience:", data.base_experience);
  console.log("");
}

// Get Pikachu’s name and types
async function fetchPikachuTypes() {
  const response = await fetch(`${BASE_URL}/pokemon/pikachu`);
  const data = await response.json();
  const types = data.types.map(t => t.type.name); // get list of type names
  console.log("Pikachu:", data.name);
  console.log("Types:", types.join(", "));
  console.log("");
}

// Get Eevee’s name and abilities
async function fetchEeveeAbilities() {
  const response = await fetch(`${BASE_URL}/pokemon/eevee`);
  const data = await response.json();
  const abilities = data.abilities.map(a => a.ability.name);
  console.log("Eevee:", data.name);
  console.log("Abilities:", abilities.join(", "));
  console.log("");
}

// Group 2

// Get the name of the second Pokémon
async function fetchSecondPokemon() {
  const response = await fetch(`${BASE_URL}/pokemon/2`);
  const data = await response.json();
  console.log("Second Pokémon:", data.name);
  console.log("");
}

// Get the first Berry and show its flavor
async function fetchFirstBerryFlavor() {
  const response = await fetch(`${BASE_URL}/berry/1`);
  const data = await response.json();
  console.log("First Berry Name:", data.name);
  console.log("Berry Flavor:", data.flavors[0].flavor.name);
  console.log("");
}

// Get the first Item and show its cost
async function fetchFirstItem() {
  const response = await fetch(`${BASE_URL}/item/1`);
  const data = await response.json();
  console.log("Item Name:", data.name);
  console.log("Cost:", data.cost);
  console.log("");
}

// Group 3

// Get an ability by ID and show its name and effect
async function fetchAbilityById(id) {
  const response = await fetch(`${BASE_URL}/ability/${id}`);
  const data = await response.json();
  console.log(`Ability #${id}:`, data.name);
  console.log("Effect:", data.effect_entries[0].effect);
  console.log("");
}

// Get an item by ID and show its name and category
async function fetchItemById(id) {
  const response = await fetch(`${BASE_URL}/item/${id}`);
  const data = await response.json();
  console.log(`Item #${id}:`, data.name);
  console.log("Category:", data.category.name);
  console.log("");
}

// Get multiple Pokémon by ID and show their names and abilities
async function fetchPokemonByIds(ids) {
  for (let id of ids) {
    const response = await fetch(`${BASE_URL}/pokemon/${id}`);
    const data = await response.json();
    const abilities = data.abilities.map(a => a.ability.name);
    console.log(`Pokémon #${id}:`, data.name);
    console.log("Abilities:", abilities.join(", "));
    console.log("");
  }
}

// Main function
// Calling all my functions here in order
async function main() {
  // Group 1
  await fetchSquirtleData();
  await fetchPikachuTypes();
  await fetchEeveeAbilities();

  // Group 2
  await fetchSecondPokemon();
  await fetchFirstBerryFlavor();
  await fetchFirstItem();

  // Group 3
  await fetchAbilityById(1);
  await fetchItemById(1);
  await fetchPokemonByIds([1, 4, 7]); // Bulbasaur, Charmander, Squirtle
}

// run the main function
main();