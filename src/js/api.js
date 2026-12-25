const BASE_URL = `https://rickandmortyapi.com/api`;

const formCharacters = document.querySelector('.list_characters_form_js');
const listCharacters = document.querySelector('.list_characters_js');
const listCharactersError = document.querySelector(".list_characters_error_js")

const getCharacters = async () => {
  const resp = await fetch(`${BASE_URL}/character`);
  if (!resp.ok) {
    throw new Error(resp.status);
  }
  const characters = await resp.json();
  return characters;
};

const renderCharacters = characters => {
  const charactersMarkup = characters
    .map(character => {
      return `
        <div class="list_characters_card" data-action="open-modal" data-id="${character.id}">
          <img src="${character.image}" alt="${character.name}">
          <p class="list_characters_card_name">${character.name}</p>
          <p class="list_characters_card_origin"><span class="list_characters_card_origin-span">Origin: </span>${character.origin.name}</p>
          <p class="list_characters_card_location"><span class="list_characters_card_location-span">Location: </span>${character.location.name}</p>
        </div>
      `;
    })
    .join('');
  listCharacters.innerHTML = charactersMarkup;
};

getCharacters()
  .then(data => {
    listCharactersError.classList.add("characters_error");
    renderCharacters(data.results);
  })
  .catch(err => {
    listCharactersError.classList.remove("characters_error");
    console.log(err);
  });