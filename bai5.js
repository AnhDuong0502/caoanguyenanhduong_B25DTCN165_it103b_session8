const players = [
  "Messi - Forward - 30 - 10",
  "Ronaldo - Forward - 28 - 12",
  "Neymar - Forward - 25 - 13",
  "De Bruyne - Midfielder - 10 - 23",
  "Kante - Midfielder - 5 - 4",
  "Van Dijk - Defender - 3 - 5",
  "Alisson - Goalkeeper - 0 - 1"
];

const reportTopPerformers = function(minPerformance, playerList) {
  const filtered = playerList
    .map(player => {
      const parts = player.split(" - ");
      const name = parts[0];
      const goals = Number(parts[2]);
      const assists = Number(parts[3]);
      return { name, performance: goals + assists };
    })
    .filter(player => player.performance >= minPerformance);

  filtered.forEach(player => {
    console.log(`${player.name}: ${player.performance}`);
  });

  const total = filtered.reduce((sum, player) => sum + player.performance, 0);

  console.log(`Tổng hiệu suất: ${total}`);

  return total;
};