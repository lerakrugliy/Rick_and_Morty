import { createEpisodeCard } from "./create-episodes-markup.js";
import { openEpisode } from "./modal_episodes.js";

const form = document.querySelector(".ep-filters");
const search = document.querySelector("#episode-search");
const season = document.querySelector("#episode-season");
const grid = document.querySelector(".ep-grid");
const message = document.querySelector(".ep-empty");
const noResults = document.querySelector(".ep-no-results");
const loadButton = document.querySelector(".ep-load");

const pageSize = 20;
let episodes = [];
let visibleCount = pageSize;
let failed = false;

function showMessage(text) {
  message.textContent = text;
  message.hidden = !text;
}

function showEpisodes() {
  const name = search.value.trim().toLowerCase();
  const selectedSeason = season.value;
  const filtered = episodes.filter(function (episode) {
    const number = String(Number(episode.episode.slice(1, 3)));
    return episode.name.toLowerCase().includes(name) &&
      (selectedSeason === "all" || number === selectedSeason);
  });

  grid.replaceChildren();
  filtered.slice(0, visibleCount).forEach(function (episode) {
    const card = createEpisodeCard(episode);
    card.querySelector(".ep-open").addEventListener("click", function () {
      openEpisode(episode);
    });
    grid.append(card);
  });

  showMessage("");
  noResults.hidden = filtered.length > 0;
  loadButton.textContent = "Load more";
  loadButton.hidden = filtered.length <= visibleCount;
}

function addSeasons() {
  const seasons = new Set(episodes.map(function (episode) {
    return Number(episode.episode.slice(1, 3));
  }));

  seasons.add(6);
  season.replaceChildren(new Option("All seasons", "all"));
  Array.from(seasons).sort(function (a, b) { return a - b; }).forEach(function (number) {
    const option = document.createElement("option");
    option.value = String(number);
    option.textContent = "Season " + number;
    season.append(option);
  });
}

async function loadEpisodes() {
  failed = false;
  noResults.hidden = true;
  loadButton.hidden = true;
  showMessage("Loading episodes...");

  try {
    let url = "https://rickandmortyapi.com/api/episode";
    const results = [];
    while (url) {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Could not load episodes");
      }
      const data = await response.json();
      results.push(...data.results);
      url = data.info.next;
    }
    episodes = results;
    addSeasons();
    showEpisodes();
  } catch (error) {
    failed = true;
    showMessage("Could not load episodes. Please try again.");
    loadButton.textContent = "Try again";
    loadButton.hidden = false;
  }
}

function resetList() {
  visibleCount = pageSize;
  if (!failed && episodes.length) {
    showEpisodes();
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  resetList();
});
search.addEventListener("input", resetList);
season.addEventListener("change", resetList);
loadButton.addEventListener("click", function () {
  if (failed) {
    loadEpisodes();
    return;
  }
  visibleCount += pageSize;
  showEpisodes();
});

loadEpisodes();
