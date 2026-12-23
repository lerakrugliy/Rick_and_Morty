export function createEpisodeCard(episode) {
  const card = document.createElement("li");
  card.className = "ep-card";
  card.innerHTML = `
    <h2 class="ep-card-title"></h2>
    <div class="ep-card-info">
      <div>
        <span>Season</span>
        <p class="ep-card-season"></p>
      </div>
      <div>
        <span>Air date</span>
        <p class="ep-card-date"></p>
      </div>
    </div>
  `;

  card.querySelector(".ep-card-title").textContent = episode.name;
  card.querySelector(".ep-card-season").textContent = Number(episode.episode.slice(1, 3));
  card.querySelector(".ep-card-date").textContent = episode.air_date;
  return card;
}
