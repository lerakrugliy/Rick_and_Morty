import season1 from "../img/season-1.png";
import season2 from "../img/season-2.png";
import season3 from "../img/season-3.png";
import season4 from "../img/season-4.png";
import season5 from "../img/season-5.png";
import season6 from "../img/season-6.png";

const seasonImages = [season1, season2, season3, season4, season5, season6];

export function createEpisodeCard(episode) {
  const card = document.createElement("li");
  card.className = "ep-card";
  card.innerHTML = `
    <h2 class="ep-card-title">
      <button class="ep-open" type="button" aria-haspopup="dialog"></button>
    </h2>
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

  const season = Number(episode.episode.slice(1, 3));
  const image = seasonImages[season - 1];
  if (image) {
    card.style.setProperty("--episode-image", 'url("' + image + '")');
  }

  card.querySelector(".ep-open").textContent = episode.name;
  card.querySelector(".ep-card-season").textContent = season;
  card.querySelector(".ep-card-date").textContent = episode.air_date;
  return card;
}
