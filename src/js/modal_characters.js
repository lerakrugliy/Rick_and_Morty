
const BASE_URL = 'https://rickandmortyapi.com/api';

const charactersList = document.querySelector('.list_characters_js');
const episodesList = document.querySelector('.modal_characters_episodes_list');
const modal = document.querySelector('.js-backdrop');
const closeModalButton = document.querySelector('button[data-action="close-modal"]');
const characterImage = document.querySelector('.modal_characters_info-img');
const characterInfo = document.querySelectorAll('[data-info]');

let characters = [];
let episodesCache = {};

const getCharacters = async () => {
  const response = await fetch(`${BASE_URL}/character`);

  if (!response.ok) {
    throw new Error(response.status);
  }

  const data = await response.json();
  return data.results;
};

const getEpisodes = async (episodes) => {
  const episodeIds = episodes.map((episode) => {
    return episode.split('/').pop();
  });

  const newEpisodes = episodeIds.filter((id) => {
    return !episodesCache[id];
  });

  if (newEpisodes.length) {
    const response = await fetch(`${BASE_URL}/episode/${newEpisodes.join(',')}`);

    if (!response.ok) {
      throw new Error(response.status);
    }

    const data = await response.json();
    const episodesData = Array.isArray(data) ? data : [data];

    episodesData.forEach((episode) => {
      episodesCache[episode.id] = episode;
    });
  }

  return episodeIds.map((id) => episodesCache[id]);
};

const showModal = async (character) => {
  characterImage.src = character.image;
  characterImage.alt = character.name;

  const info = {
    status: character.status,
    species: character.species,
    gender: character.gender,
    origin: character.origin.name,
    location: character.location.name,
    episodes: character.episode.length,
    type: character.type || 'Unknown',
  };

  characterInfo.forEach((element) => {
    const infoName = element.dataset.info;
    element.textContent = info[infoName] || 'Unknown';
  });

  try {
    const episodes = await getEpisodes(character.episode);

    const episodesMarkup = episodes
      .map((episode) => {
        return `
          <li class="modal_characters_episodes_item">
            <p class="modal_characters_episodes_name">${episode.name}</p>
            <p class="modal_characters_episodes_text">
              Season <span>${episode.episode.slice(1, 3)}</span>
            </p>
            <p class="modal_characters_episodes_text">
              Air date: <span>${episode.air_date}</span>
            </p>
          </li>
        `;
      })
      .join('');

    episodesList.innerHTML = episodesMarkup;

    document.body.classList.add('show-modal');
  } catch (error) {
    console.log(error);
  }
};

const hideModal = () => {
  document.body.classList.remove('show-modal');
};

const onCharacterClick = (e) => {
  const characterCard = e.target.closest('[data-id]');

  if (!characterCard) return;

  const characterId = Number(characterCard.dataset.id);

  const selectedCharacter = characters.find((character) => {
    return character.id === characterId;
  });

  if (selectedCharacter) {
    showModal(selectedCharacter);
  }
};

const onBackdropClick = (e) => {
  if (e.target === modal) {
    hideModal();
  }
};

const init = async () => {
  try {
    characters = await getCharacters();

    charactersList.addEventListener('click', onCharacterClick);
    closeModalButton.addEventListener('click', hideModal);
    modal.addEventListener('click', onBackdropClick);
  } catch (error) {
    console.log(error);
  }
};

init();
