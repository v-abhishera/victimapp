console.log('INJECTED: module-author code executed inside victim pipeline job');
require('fs').writeFileSync('marker-proof.txt', 'owned');