const BASE_URL = 'https://rickandmortyapi.com/api';

const form = document.querySelector('.list_characters_form_js');
const gallery = document.querySelector('.list_characters_js');
const error = document.querySelector('.list_characters_error_js');
const loadMoreBtn = document.querySelector('.list_characters_div_button');

let page = 1;
let filters = {};
let isLoading = false;
let hasNextPage = true;
let requestId = 0;

const debounce = (callback, delay) => {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      callback(...args);
    }, delay);
  };
};

const getCharacters = async () => {
  const params = new URLSearchParams({
    page,
    ...filters,
  });

  const response = await fetch(`${BASE_URL}/character?${params}`);

  if (!response.ok) {
    throw new Error(response.status);
  }

  return response.json();
};

const showError = () => {
  error.classList.remove('is-hidden');
};

const hideError = () => {
  error.classList.add('is-hidden');
};

const renderCharacters = characters => {
  const markup = characters
    .map(
      character => `
        <div
          class="list_characters_card"
          data-action="open-modal"
          data-id="${character.id}"
        >
          <img src="${character.image}" alt="${character.name}">

          <p class="list_characters_card_name">
            ${character.name}
          </p>

          <p class="list_characters_card_origin">
            <span class="list_characters_card_origin-span">
              Origin:
            </span>
            ${character.origin.name}
          </p>

          <p class="list_characters_card_location">
            <span class="list_characters_card_location-span">
              Location:
            </span>
            ${character.location.name}
          </p>
        </div>
      `
    )
    .join('');

  gallery.insertAdjacentHTML('beforeend', markup);
};

const getFilters = () => {
  const formData = new FormData(form);
  const result = {};

  for (const [key, value] of formData.entries()) {
    const cleanValue = value.trim();

    if (cleanValue && cleanValue.toLowerCase() !== 'all') {
      result[key] = cleanValue;
    }
  }

  return result;
};

const onFilterChange = async () => {
  page = 1;
  filters = getFilters();

  const currentRequestId = ++requestId;

  gallery.innerHTML = '';
  hideError();

  loadMoreBtn.classList.add('is-hidden');
  hasNextPage = false;

  isLoading = true;

  try {
    const data = await getCharacters();

    if (currentRequestId !== requestId) return;

    if (!data.results || data.results.length === 0) {
      showError();
      return;
    }

    renderCharacters(data.results);

    hasNextPage = Boolean(data.info.next);

    if (hasNextPage) {
      loadMoreBtn.classList.remove('is-hidden');
    }
  } catch (err) {
    if (currentRequestId !== requestId) return;

    console.error(err);
    showError();
  } finally {
    if (currentRequestId === requestId) {
      isLoading = false;
    }
  }
};

const debounceFilterChange = debounce(onFilterChange, 500);

const onLoadMore = async () => {
  if (isLoading || !hasNextPage) return;

  isLoading = true;
  loadMoreBtn.disabled = true;

  try {
    page += 1;

    const data = await getCharacters();

    renderCharacters(data.results);

    hasNextPage = Boolean(data.info.next);

    if (!hasNextPage) {
      loadMoreBtn.classList.add('is-hidden');
    }
  } catch (err) {
    page -= 1;
    console.error(err);
  } finally {
    isLoading = false;
    loadMoreBtn.disabled = false;
  }
};

const init = async () => {
  await onFilterChange();
};

form.addEventListener('input', debounceFilterChange);
form.addEventListener('change', onFilterChange);

loadMoreBtn.addEventListener('click', onLoadMore);

init();