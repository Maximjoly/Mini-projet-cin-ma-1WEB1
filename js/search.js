import { ClésApi } from "./config.js";

const champRecherche = document.querySelector("#champ-recherche");
const messageRecherche = document.querySelector("#message-recherche");
const listeResultats = document.querySelector("#resultats-films");
const boutonChargerPlus = document.querySelector("#charger-plus-recherche");

let temporisateur;
let rechercheActuelle = "";
let pageActuelle = 0;
let resultatsAffiches = 0;
let numeroRequete = 0;

champRecherche.addEventListener("input", () => {
  clearTimeout(temporisateur);
  numeroRequete++;

  const recherche = champRecherche.value.trim();

  listeResultats.replaceChildren();
  boutonChargerPlus.hidden = true;
  boutonChargerPlus.disabled = false;
  pageActuelle = 0;
  resultatsAffiches = 0;

  if (recherche.length < 2) {
    rechercheActuelle = "";
    messageRecherche.textContent = "Tape au moins deux lettres.";
    return;
  }

  rechercheActuelle = recherche;
  messageRecherche.textContent = "Recherche en cours…";

  temporisateur = setTimeout(() => {
    chercherFilms(recherche, 1, false);
  }, 400);
});

async function chercherFilms(titre, page, ajouter) {
  const numeroRequeteActuelle = ++numeroRequete;

  messageRecherche.textContent = "Recherche en cours…";

  const url = new URL("https://www.omdbapi.com/");
  url.searchParams.set("apikey", ClésApi);
  url.searchParams.set("s", titre);
  url.searchParams.set("page", page);

  try {
    const reponse = await fetch(url);

    if (!reponse.ok) {
      throw new Error(`Erreur HTTP : ${reponse.status}`);
    }
    const resultat = await reponse.json();

    if (numeroRequeteActuelle !== numeroRequete) {
      return;
    }
    if (resultat.Response === "False") {
      messageRecherche.textContent = "Aucun film trouvé.";
      boutonChargerPlus.hidden = true;
      return;
    }
    afficherResultats(resultat.Search, ajouter);

    pageActuelle = page;
    resultatsAffiches += resultat.Search.length;

    const totalResultats = Number(resultat.totalResults);
    messageRecherche.textContent = `${totalResultats} résultat(s) trouvé(s).`;

    boutonChargerPlus.hidden = resultatsAffiches >= totalResultats;
  } catch (erreur) {
    if (numeroRequeteActuelle === numeroRequete) {
      messageRecherche.textContent = "La recherche a échoué.";
      console.error(erreur);
    }
  }
}
function afficherResultats(films, ajouter = false) {
  if (!ajouter) {
    listeResultats.replaceChildren();
  }

  for (const film of films) {
    const carte = document.createElement("article");
    carte.classList.add("film-carte");

    const urlDetails = `movie.html?id=${film.imdbID}`;

    if (film.Poster && film.Poster !== "N/A") {
      const lienAffiche = document.createElement("a");
      lienAffiche.href = urlDetails;

      const image = document.createElement("img");
      image.src = film.Poster;
      image.alt = `Affiche du film ${film.Title}`;

      lienAffiche.append(image);
      carte.append(lienAffiche);
    }

    const titre = document.createElement("h3");
    titre.textContent = film.Title;

    const lienDetails = document.createElement("a");
    lienDetails.href = urlDetails;
    lienDetails.textContent = "Voir les détails";
    lienDetails.classList.add("lien-details-film");

    carte.append(titre, lienDetails);
    listeResultats.append(carte);
  }
}
boutonChargerPlus.addEventListener("click", async () => {
  if (!rechercheActuelle || boutonChargerPlus.disabled) {
    return;
  }
  boutonChargerPlus.disabled = true;
  await chercherFilms(rechercheActuelle, pageActuelle + 1, true);
  boutonChargerPlus.disabled = false;
});
