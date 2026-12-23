
const bcrypt = require('bcrypt');
async function main() {
    if (!process.env.ADMIN_PASSWORD) throw new Error('Set the ADMIN_PASSWORD environment variable first.');
    const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
    console.log(hash);
}
main();
