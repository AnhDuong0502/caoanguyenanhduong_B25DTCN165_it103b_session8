const players = [
  "Messi - Forward - 30",
  "Ronaldo - Forward - 28",
  "Neymar - Forward - 25",
  "De Bruyne - Midfielder - 10",
  "Kante - Midfielder - 5",
  "Van Dijk - Defender - 3",
  "Alisson - Goalkeeper - 0"
];

const getReversedNames = function(playerList) {
  return playerList
    .map(player => player.split(" - ")[0])
    .slice()
    .reverse();
};