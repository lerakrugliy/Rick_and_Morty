const modal = document.querySelector(".ep-modal");
const cast = modal.querySelector(".ep-cast");
const status = modal.querySelector(".ep-cast-status");
const mainNames = ["Rick Sanchez", "Morty Smith", "Beth Smith", "Jerry Smith", "Summer Smith"];

async function getCharacters(urls, signal) {
  if (!urls.length) return [];

  const ids = urls.map(url => url.split("/").pop());
  const response = await fetch("https://rickandmortyapi.com/api/character/" + ids.join(","), { signal });
  if (!response.ok) throw new Error("Could not load characters");

  const data = await response.json();
  const characters = Array.isArray(data) ? data : [data];
  return mainNames
    .map(name => characters.find(character => character.name === name))
    .filter(Boolean)
    .slice(0, 4);
}

function showCharacter(character) {
  const item = document.createElement("li");
  const image = document.createElement("img");
  image.src = character.image;
  image.alt = "";
  image.addEventListener("error", () => image.remove());
  item.append(image, character.name.split(" ")[0]);
  cast.append(item);
}

export async function openEpisode(episode) {
  modal.querySelector("#ep-modal-title").textContent = episode.name;
  modal.querySelector(".ep-id").textContent = String(episode.id).padStart(3, "0");
  modal.querySelector(".ep-date").textContent = episode.air_date;
  cast.replaceChildren();
  status.textContent = "Loading characters...";
  modal.showModal();

  const controller = new AbortController();
  modal.addEventListener("close", () => controller.abort(), { once: true });

  try {
    const characters = await getCharacters(episode.characters, controller.signal);
    if (controller.signal.aborted) return;
    status.textContent = characters.length ? "" : "No major characters listed.";
    characters.forEach(showCharacter);
  } catch (error) {
    if (error.name !== "AbortError") {
      status.textContent = "Could not load characters. Please try again.";
    }
  }
}

modal.querySelector(".ep-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", event => {
  if (event.target === modal) modal.close();
});
