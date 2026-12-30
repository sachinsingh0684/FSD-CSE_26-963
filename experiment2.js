const fs = require('fs/promises');
const file = 'student.txt';
async function main() {
  try {
    await fs.writeFile(file, 'Name: Asha\n');
    console.log('Created');
    console.log(await fs.readFile(file, 'utf8'));
    await fs.appendFile(file, 'Course: Node.js\n');
    console.log('Updated');
    console.log(await fs.readFile(file, 'utf8'));
    await fs.unlink(file);
    console.log('Deleted');
  } catch (err) {
    console.error(err.message);
  }
}

main();