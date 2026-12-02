// Tableau des questions et reponse
let questions = [
  {
    question: "Quelle est la capitale de la russie?",
    reponse: "moscou"
  },
  {
    question: "Combien font 9 x 5 ?",
    reponse: "45"
  },
  {
    question: "Quel langage utilise-t-on pour le web côté client?",
    reponse: "javascript"
  },
  {
    question: "Quelle est la couleur d'un creeper dans le jeux minecraft?",
    reponse: "vert"
  }
];

let score = 0;

// On pose chaque question
for (let i = 0; i < questions.length; i++) {
  let reponseJoueur = prompt(questions[i].question);

  // On compare en ignorant les majuscules/minuscules
  if (reponseJoueur.toLowerCase() === questions[i].reponse) {
    alert("Bonne réponse !");
    score = score + 1;
  } else {
    alert("Mauvaise réponse. La bonne réponse était : " + questions[i].reponse);

  }
}



// chifumi
let choix = ["pierre", "feuille", "ciseaux"];

let scoreJoueur = 0;
let scoreOrdinateur = 0;

// Fonction pour jouer
function chifumi(joueur) {

    // Choix aléatoire de l'ordinateur
    let ordinateur = choix[Math.floor(Math.random() * choix.length)];

    alert("Tu as choisi : " + joueur);
    alert("L'ordinateur a choisi : " + ordinateur);

    // Vérification du résultat
    if (joueur === ordinateur) {
        alert("Égalité !");
    }
    else if (
        (joueur === "pierre" && ordinateur === "ciseaux") ||
        (joueur === "feuille" && ordinateur === "pierre") ||
        (joueur === "ciseaux" && ordinateur === "feuille")
    ) {
        alert("Tu as gagné !");
        scoreJoueur++;
    }
    else {
        alert("Tu as perdu !");
        scoreOrdinateur++;
    }
}

// Lancement des 3 manches
for (let manche = 1; manche <= 3; manche++) {

    let joueur = prompt("Manche " + manche + " : Pierre, feuille ou ciseaux ?");

    // Vérification du choix
    if (!choix.includes(joueur)) {
        alert("Choix invalide !");
        manche--;
        continue;
    }

    chifumi(joueur);
}

// Résultat final
alert(
    "Score final :\n" +
    "Joueur : " + scoreJoueur + "\n" +
    "Ordinateur : " + scoreOrdinateur
);

// Déterminer le gagnant
if (scoreJoueur > scoreOrdinateur) {
    alert("Tu as remporté la partie !");
}
else if (scoreJoueur < scoreOrdinateur) {
    alert("L'ordinateur a remporté la partie !");
}
else {
    alert("Match nul !");
}
