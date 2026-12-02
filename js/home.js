import { ClésApi } from "./config.js";

async function chercherFilm(titre) {
  const url = new URL("https://www.omdbapi.com/");
  url.searchParams.set("apikey", ClésApi);
  url.searchParams.set("t", titre);

  const reponse = await fetch(url);
  const film = await reponse.json();

  if (film.Response === "False") {
    throw new Error(film.Error);
  }
  return film;
}

const listeNouveautes = document.querySelector(
  ".page-acceuil-list-film-nouveautés-api",
);

const listeClassiques = document.querySelector(
  ".page-acceuil-list-film-classique-api",
);

function afficherFilm(film, listeFilms) {
  const carte = document.createElement("article");
  carte.classList.add("film-carte");

  if (film.Poster && film.Poster !== "N/A") {
    const image = document.createElement("img");
    image.src = film.Poster;
    image.alt = `Affiche du film ${film.Title}`;
    carte.append(image);
  }

  const titre = document.createElement("h3");
  titre.textContent = film.Title;

  const lien = document.createElement("a");
  lien.href = `movie.html?id=${film.imdbID}`;
  lien.textContent = "Voir les détails";

  carte.append(titre, lien);
  listeFilms.append(carte);
}
async function chargerFilms(titres, listeFilms) {
  for (const titre of titres) {
    try {
      const film = await chercherFilm(titre);
      afficherFilm(film, listeFilms);
    } catch (erreur) {
      console.error(`Impossible de charger ${titre} :`, erreur);
    }
  }
}

const titresNouveautes = [
  "Focker In-Law",
  "Dune : Part Three",
  "Avengers: Doomsday",
  "I Play Rocky",
];

const titresClassiques = [
  "2001: A Space Odyssey",
  "12 Angry Men",
  "Barry Lyndon",
  "Paths of Glory",
];

const autreNouveautes = [
  "the Super Mario Galaxy Movie",
  "Toy Story 5",
  "Disclosure Day",
  "Spider-Man : Brand New Day",
];

const autresClassiques = [
  "The Matrix",
  "Jaws",
  "The Remains of the Day",
  "The Lord of the Rings",
];

await chargerFilms(titresNouveautes, listeNouveautes);
await chargerFilms(titresClassiques, listeClassiques);

const boutonNouveautes = document.querySelector("#charger-plus-nouveautes");
const boutonClassique = document.querySelector("#charger-plus-classiques");

boutonNouveautes.addEventListener("click", async () => {
  boutonNouveautes.disabled = true;
  await chargerFilms(autreNouveautes, listeNouveautes);
  boutonNouveautes.hidden = true;
});

boutonClassique.addEventListener("click", async () => {
  boutonClassique.disabled = true;
  await chargerFilms(autresClassiques, listeClassiques);
  boutonClassique.hidden = true;
});
