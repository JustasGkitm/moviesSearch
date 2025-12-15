const API_KEY = "4f09c3c2";

function showHome() {
    home.classList.remove("d-none");
    favorites.classList.add("d-none");
}

function showFavorites() {
    home.classList.add("d-none");
    favorites.classList.remove("d-none");
    loadFavorites();
}

function searchMovie() {
    const title = searchInput.value.trim();
    if (!title) return;

    fetch(`http://www.omdbapi.com/?t=${title}&apikey=${API_KEY}`)
        .then(r => r.json())
        .then(d => {
            if (d.Response === "False") {
                result.innerHTML = `<p class="text-danger">Filmas nerastas</p>`;
                return;
            }

            result.innerHTML = `
                <div class="card p-3 mb-3">
                    <h4>${d.Title} (${d.Year})</h4>
                    ${d.Poster !== "N/A" ? `<img src="${d.Poster}" class="img-fluid mb-2">` : ""}
                    <p><b>Žanras:</b> ${d.Genre}</p>
                    <p><b>Režisierius:</b> ${d.Director}</p>
                    <p><b>Aktoriai:</b> ${d.Actors}</p>
                    <p><b>Aprašymas:</b> ${d.Plot}</p>
                    <p><b>IMDb reitingas:</b> ${d.imdbRating}</p>
                    <p><b>Kalba:</b> ${d.Language}</p>
                    <p><b>Šalis:</b> ${d.Country}</p>
                    <p><b>Trukmė:</b> ${d.Runtime}</p>
                    <button class="btn btn-success" onclick='addToFavorites(${JSON.stringify(d)})'>Patinka</button>
                </div>
            `;
        });
}

function addToFavorites(movie) {
    let f = JSON.parse(localStorage.getItem("favorites")) || [];
    if (!f.find(m => m.imdbID === movie.imdbID)) {
        f.push(movie);
        localStorage.setItem("favorites", JSON.stringify(f));
    }
}

function loadFavorites() {
    let f = JSON.parse(localStorage.getItem("favorites")) || [];
    favoritesList.innerHTML = "";

    f.forEach((m,i) => {
        favoritesList.innerHTML += `
            <div class="col-md-4">
                <div class="card p-2">
                    <h6>${m.Title}</h6>
                    ${m.Poster !== "N/A" ? `<img src="${m.Poster}" class="img-fluid mb-2">` : ""}
                    <p><b>IMDb reitingas:</b> ${m.imdbRating}</p>
                    <button class="btn btn-danger btn-sm" onclick="removeFavorite(${i})">Pašalinti</button>
                </div>
            </div>
        `;
    });
}

function removeFavorite(i) {
    let f = JSON.parse(localStorage.getItem("favorites"));
    f.splice(i,1);
    localStorage.setItem("favorites", JSON.stringify(f));
    loadFavorites();
}
