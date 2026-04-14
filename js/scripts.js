const API_URL = "https://pokeapi.co/api/v2/pokemon";
const pokemonImage = document.querySelector(".pokemon__image");
const pokemonName = document.querySelector(".pokemon__name");
const pokemonNumber = document.querySelector(".pokemon__number");
const form = document.getElementById("form");
const input = document.querySelector("#search");
const btnPrev = document.querySelector(".btn_prev");
const btnNext = document.querySelector(".btn_next");

let searchPokemon = 417;

const fetchData = async (pokemon) => {
    try {
        const response = await fetch(`${API_URL}/${pokemon}`);

        if (!response.ok) {
            throw new Error("Pokémon não encontrado");
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
        return null;
    }
};

const renderPokemon = async (pokemon) => {
    pokemonName.innerHTML = "Loading...";
    pokemonNumber.innerHTML = "";
    pokemonImage.style.display = "none";

    const data = await fetchData(pokemon);

    if (data) {
        const animatedSprite =
            data.sprites.versions["generation-v"]["black-white"].animated.front_default;

        const staticSprite =
            data.sprites.versions["generation-v"]["black-white"].front_default;

        pokemonImage.style.display = "block";
        pokemonImage.src = animatedSprite || staticSprite || data.sprites.front_default;
        pokemonNumber.innerHTML = `${data.id} - `;
        pokemonName.innerHTML = data.name;
        searchPokemon = data.id;
        input.value = "";
    } else {
        pokemonImage.style.display = "none";
        pokemonNumber.innerHTML = "";
        pokemonName.innerHTML = "Not found :c";
    }
};

form.addEventListener("submit", (event) => {
    event.preventDefault();
    renderPokemon(input.value.toLowerCase());
});

btnPrev.addEventListener("click", () => {
    if (searchPokemon > 1) {
        searchPokemon -= 1;
        renderPokemon(searchPokemon);
    }
});

btnNext.addEventListener("click", () => {
    searchPokemon += 1;
    renderPokemon(searchPokemon);
});

renderPokemon(searchPokemon);