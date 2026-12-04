import { ClésApi } from "./config.js";
const parametreURL = new URLSearchParams(window.location.search);
const imdbID = parametreURL.get("id");
const titreFilm = document.querySelector("#film-titre");

if (!imdbID) {
  titreFilm.textContent = "Aucun film n'a été sélectionné";
} else {
  chargerFilm(imdbID);
}

async function chargerFilm(id) {
  const url = new URL("https://www.omdbapi.com");
  url.searchParams.set("apikey", ClésApi);
  url.searchParams.set("i", id);

  try {
    const reponse = await fetch(url);
    const film = await reponse.json();

    if (film.Response === "False") {
      titreFilm.textContent = "Film introuvable.";
      return;
    }
    titreFilm.textContent = film.Title;
    const posterFilm = document.querySelector("#film-poster");
    if (film.Poster && film.Poster !== "N/A") {
      posterFilm.src = film.Poster;
      posterFilm.alt = `Affiche de ${film.Title}`;
      posterFilm.hidden = false;
    }
    document.querySelector("#film-resume").textContent = film.Plot;
    document.querySelector("#film-genre").textContent = film.Genre;
    document.querySelector("#film-acteurs").textContent = film.Actors;

    const dateDVD = new Date(film.DVD);

    if (film.DVD !== "N/A" && !Number.isNaN(dateDVD.getTime())) {
      document.querySelector("#film-dvd").textContent =
        dateDVD.toLocaleDateString("fr-FR");
    } else {
      document.querySelector("#film-dvd").textContent = "Date non disponible";
    }

    const notesFilm = document.querySelector("#film-notes");

    if (film.Ratings.length > 0) {
      notesFilm.textContent = film.Ratings.map(
        (note) => `${note.Source} : ${note.Value}`,
      ).join(" | ");
    }
  } catch (erreur) {
    titreFilm.textContent = "Impossible de charger le film.";
    console.error(erreur);
  }
}
