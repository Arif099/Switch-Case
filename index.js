// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const userRole = prompt('Enter role: ');

switch (userRole.toLowerCase()) {
  case 'admin':
    console.log('Full access');
    break;
  case 'manager':
    console.log('Limited access');
    break;
  case 'employee':
    console.log('Basic access');
    break;
  default:
    console.log('Role not recognized');
}
