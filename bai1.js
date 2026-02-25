const players = [
  "Messi - Forward",
  "Ronaldo - Forward",
  "Neymar - Forward",
  "De Bruyne - Midfielder",
  "Kante - Midfielder",
  "Van Dijk - Defender",
  "Alisson - Goalkeeper"
];
function displayplayers(players){
players.forEach(function(players){
    console.log(`${players}`)
});
};
displayplayers(players);