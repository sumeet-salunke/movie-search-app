
const searchBtn = document.getElementById("search-btn");
const searchInput = document.getElementById("search-input");
const resultSection = document.getElementById("results-section");

function handeSearch() {
  const movieName = searchInput.value.trim();
  if (movieName === "") {
    alert("Please enter a movie name");
    return;
  }
  fetchMovies(movieName);
  resultSection.innerHTML = "";


}
async function fetchMovies(movieName) {
  resultSection.textContent = "Loading movies....";
  const url = `https://search.imdbot.workers.dev/?q=${movieName}`;
  const response = await fetch(url);
  const data = await response.json();

  const movieList = data.description;

  resultSection.innerHTML = "";

  if (!movieList) {
    resultSection.textContent = "No movies found";
    return;
  }


  for (let i = 0; i < movieList.length; i++) {
    const movie = movieList[i];
    const movieCard = document.createElement("div");
    movieCard.classList.add("movie-card");

    const poster = document.createElement("img");
    if (movie["#IMG_POSTER"] && movie["#IMG_POSTER"] !== "N/A") {

      poster.src = movie["#IMG_POSTER"];
    } else {
      poster.src = "assets/placeholder.png";
    }
    poster.onerror = () => {
      poster.src = "assets/placeholder.png";
    }
    const title = document.createElement("h3");
    title.textContent = movie["#TITLE"];

    const year = document.createElement("p");
    year.textContent = movie["#YEAR"];
    movieCard.append(poster);
    movieCard.append(title);
    movieCard.append(year);

    resultSection.appendChild(movieCard);
  }
}

searchBtn.addEventListener("click", handeSearch);

searchInput.addEventListener("keypress", (event) => {
  if (event.key === "Enter") {
    handeSearch();
  }
});