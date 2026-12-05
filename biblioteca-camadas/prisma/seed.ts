import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  await prisma.livro.deleteMany();
  await prisma.$executeRawUnsafe("DELETE FROM sqlite_sequence WHERE name = 'Livro'");
  await prisma.livro.createMany({
    data: [
      { id: 1, titulo: 'Iracema', autor: 'José de Alencar', disponivel: true },
      { id: 2, titulo: 'Dom Casmurro', autor: 'Machado de Assis', disponivel: true },
      { id: 3, titulo: 'Grande Sertão: Veredas', autor: 'Guimarães Rosa', disponivel: false },
      { id: 4, titulo: 'Vidas Secas', autor: 'Graciliano Ramos', disponivel: true },
      { id: 5, titulo: 'Memórias Póstumas', autor: 'Machado de Assis', disponivel: true }
    ]
  });
  console.log('banco populado com 5 livros');
  await prisma.$disconnect();
}

main();
