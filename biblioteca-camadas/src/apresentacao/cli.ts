import { consultarLivro } from '../negocio/consultar-livro';
// import { emprestarLivro } from '../negocio/emprestar-livro';
import { prisma } from '../persistencia/prisma';

async function main(): Promise<void> {
  const comando = process.argv[2];
  const id = Number(process.argv[3]);

  if (Number.isNaN(id)) {
    console.log('uso: npm run consultar <id>');
    await prisma.$disconnect();
    return;
  }

  if (comando === 'consultar') {
    const livro = await consultarLivro(id);
    console.log(`${livro.titulo} — ${livro.autor} — ${livro.situacao}`);
  // } else if (comando === 'emprestar') {
  //   console.log(await emprestarLivro(id));
  } else {
    console.log('comandos: consultar <id>');
  }

  await prisma.$disconnect();
}

main().catch(async (erro) => {
  console.log(`erro: ${erro.message}`);
  process.exitCode = 1;
  await prisma.$disconnect();
});
