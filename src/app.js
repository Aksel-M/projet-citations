// Tableau de citations
const citations = [
  "C'est en semant de petits efforts qu'on récolte de grands succès.",
  "Apprendre sans réfléchir est vain, réfléchir sans apprendre est dangereux.",
  "La simplicité est la sophistication suprême.",
  "La meilleure façon de prévoir le futur, c’est de le créer."
];

// Fonction de génération aléatoire
function citationAleatoire() {
  const index = Math.floor(Math.random() * citations.length);
  return citations[index];
}

// Export du module
module.exports = citationAleatoire;
