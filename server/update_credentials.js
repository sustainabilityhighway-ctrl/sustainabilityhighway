
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');
const prisma = new PrismaClient();

async function main() {
    if (!process.env.ADMIN_PASSWORD) throw new Error('Set the ADMIN_PASSWORD environment variable first.');
    const email = 'sustainabilityhighway@gmail.com';
    const password = process.env.ADMIN_PASSWORD;
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.upsert({
        where: { email },
        update: {
            password: hashedPassword,
            name: 'Admin User',
            role: 'ADMIN'
        },
        create: {
            email,
            password: hashedPassword,
            name: 'Admin User',
            role: 'ADMIN'
        }
    });

    console.log('User created/updated:', user.email);
}

main().catch(console.error).finally(() => prisma.$disconnect());
