const debuts = [
  "Ça marchait hier, mais",
  "J'avais presque fini, sauf que",
  "Techniquement c'est prêt, mais",
  "Je voulais livrer ce matin, sauf que",
  "Le code est bon, mais",
  "Sur ma machine tout va bien, mais",
];

const causes = [
  "le cache a décidé de vivre sa vie",
  "une virgule a disparu en production",
  "mon chat a validé la mauvaise branche",
  "le serveur est passé à l'heure d'été tout seul",
  "la documentation parlait d'une autre version",
  "quelqu'un a renommé la variable « temp » en « temp2 »",
  "le stagiaire imaginaire a touché à la config",
  "le point-virgule grec s'est glissé dans le code",
];

const fins = [
  "donc je relance tout et je croise les doigts.",
  "donc on va dire que c'est une fonctionnalité.",
  "donc il me faut juste cinq minutes, ou trois jours.",
  "donc je propose qu'on en reparle lundi.",
  "donc j'ai ouvert un ticket et je suis parti manger.",
  "donc je vais redémarrer, d'abord moi, ensuite le serveur.",
  "donc j'accuse le Wi-Fi jusqu'à preuve du contraire.",
];

const zoneExcuse = document.querySelector("#excuse");

function auHasard(liste) {
  return liste[Math.floor(Math.random() * liste.length)];
}

function afficherExcuse() {
  let excuse;
  do {
    excuse = `${auHasard(debuts)} ${auHasard(causes)}, ${auHasard(fins)}`;
  } while (excuse === zoneExcuse.textContent);
  zoneExcuse.textContent = excuse;
}

document.querySelector("#nouvelle").addEventListener("click", afficherExcuse);
afficherExcuse();

const boutonCopier = document.querySelector("#copier");

boutonCopier.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(zoneExcuse.textContent);
    boutonCopier.textContent = "Copié !";
  } catch {
    boutonCopier.textContent = "Copie impossible";
  }
  setTimeout(() => {
    boutonCopier.textContent = "Copier";
  }, 1500);
});
