// const nom = "TaskFlow"; // ne sera pas réaffectée
// let compteur = 0; // sera modifiée
// compteur = compteur + 1;

// const tache = { titre: "Réviser", faite: false };
// tache.faite = true; // autorisé : l'objet est modifié, pas la variable
// // tache = {}; // ERREUR : réaffectation d'une constante

// // Fonction classique
// function carre(x) {
//   return x * x;
// }

// // Fonction fléchée équivalente
// const carre2 = (x) => x * x; // retour implicite si une seule expression

// const saluer = (nom) => {
//   const message = `Bonjour ${nom} !`; // gabarit de chaîne (template literal)
//   return message;
// };

// // Retourner un objet avec un retour implicite : parenthèses obligatoires
// const creerTache = (titre) => ({ titre, faite: false });

// const tache = { id: 1, titre: "Réviser", priorite: "haute" };

// // Déstructuration d'objet (avec valeur par défaut)
// const { titre, priorite, faite = false } = tache;

// // Déstructuration de tableau
// const [premier, second] = ["a", "b", "c"];

// // Propagation : copie + modification, l'original est intact
// const tacheFaite = { ...tache, faite: true };
// const liste =[1, 2, 3];
// const listeAllongee = [...liste, 4]; // [1, 2, 3, 4]

// // Raccourci de propriété : { titre: titre } s'écrit { titre }
// const nouvelle = { titre, priorite };

// const taches = [
//   { id: 1, titre: "Réviser", faite: true },
//   { id: 2, titre: "Coder le TP", faite: false },
//   { id: 3, titre: "Faire les courses", faite: false },
// ];

// const titres = taches.map((t) => t.titre);
// const restantes = taches.filter((t) => !t.faite);
// const t2 = taches.find((t) => t.id === 2);
// const nbFaites = taches.reduce((acc, t) => (t.faite ? acc + 1 : acc), 0);

// // Basculer l'état de la tâche 2 SANS modifier le tableau d'origine
// const maj = taches.map((t) => (t.id === 2 ? { ...t, faite: !t.faite } : t));

// // fichier utils.js
// export const PRIORITES = ["basse", "normale", "haute"]; // export nommé
// export default function formater(t) {
//   return t.trim();
// } // export par défaut

// // fichier main.js
// import formater, { PRIORITES } from "./utils.js";

// // async / await : attendre une promesse sans bloquer
// async function chargerTaches() {
//   try {
//     const reponse = await fetch("https://typicode.com");
//     if (!reponse.ok) throw new Error(`Erreur HTTP ${reponse.status}`);
//     const donnees = await reponse.json();
//     console.log(donnees);
//   } catch (erreur) {
//     console.error("Échec :", erreur.message);
//   }
// }
// const taches = [
// { id: 1, titre: "Réviser", faite: true },
// { id: 2, titre: "Coder le TP", faite: false },
// { id: 3, titre: "Faire les courses", faite: false },
// ];

// const titres = taches.map((t) => t.titre);
// console.log("Titres :", titres);

const taches = [
  { id: 1, titre: "Réviser", faite: true },
  { id: 2, titre: "Coder le TP", faite: false },
  { id: 3, titre: "Faire les courses", faite: false },
];

// Tableau des titres en majuscules
const titresMaj = taches.map((t) => t.titre.toUpperCase());

// Supprime la tâche d'id 3 (on garde toutes celles dont l'id est different de 3 )
const sansTache3 = taches.filter((t) => t.id !== 3);

// Ajouter une nouvelle tâche à la fin avec l'operateur de propagation (...)
const avecTache4 = [...taches, { id: 4, titre: "Lire", faite: false }];

// Modifier le titre de la tâche d'id 1 sans touchr aux autres
const titreModifie = taches.map((t) =>
  t.id === 1 ? { ...t, titre: "Réviser l'IHM" } : t,
);

// Pourcentage de tâches terminées (avec filter ou reduce)
const pourcentageFaites = Math.round(
  (taches.filter((t) => t.faite).length / taches.length) * 100,
);

// Vérifications
console.log("1. Titre majuscules : ", titresMaj);
console.log("2. Sans id 3 : ", sansTache3);
console.log("3. Avec id 4 : ", avecTache4);
console.log("4. titre id 1 modifié : ", titreModifie);
console.log("5. Pourcentage terminées : ", `${pourcentageFaites}%`);
console.log("Original intact : ", taches);
