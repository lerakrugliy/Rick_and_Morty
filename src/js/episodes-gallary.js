const form = document.querySelector('.ep-filters');
const search = document.querySelector('#episode-search');
const season = document.querySelector('#episode-season');
const cards = document.querySelectorAll('.ep-card');
const empty = document.querySelector('.ep-empty');

if (form && search && season && empty) {
  function filterEpisodes() {
    const name = search.value.trim().toLowerCase();
    const selectedSeason = season.value;
    let count = 0;

    cards.forEach(function (card) {
      const title = card.dataset.title.toLowerCase();
      const matchesName = title.includes(name);
      const matchesSeason = selectedSeason === 'all' || card.dataset.season === selectedSeason;

      card.hidden = !(matchesName && matchesSeason);
      if (!card.hidden) {
        count = count + 1;
      }
    });

    empty.hidden = count > 0;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    filterEpisodes();
  });
  search.addEventListener('input', filterEpisodes);
  season.addEventListener('change', filterEpisodes);
}
