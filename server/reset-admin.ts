import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    if (!process.env.ADMIN_PASSWORD) throw new Error('Set the ADMIN_PASSWORD environment variable first.');
    const email = 'sustainabilityhighway@gmail.com';
    console.log(`Checking for user: ${email}`);

    const user = await prisma.user.findUnique({ where: { email } });

    const password = process.env.ADMIN_PASSWORD as string;
    const hashedPassword = await bcrypt.hash(password, 10);

    if (user) {
        console.log('User exists. Updating password...');
        await prisma.user.update({
            where: { email },
            data: { password: hashedPassword }
        });
        console.log(`Success! Password for ${email} updated.`);
    } else {
        console.log('User does not exist. Creating user...');
        await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name: 'Admin',
                role: 'ADMIN'
            }
        });
        console.log(`Success! Created user ${email}.`);
    }
}

main()
    .catch(e => {
        console.error('Error:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
