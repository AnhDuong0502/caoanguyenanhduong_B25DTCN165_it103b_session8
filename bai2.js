const players = [
  "Messi",
  "Ronaldo",
  "Neymar",
  "De Bruyne",
  "Kante",
  "Van Dijk",
  "Alisson"
];

const getUpperNames = function(playerNames) {
  return playerNames.map(name => name.toUpperCase());
};

console.log(getUpperNames(players));