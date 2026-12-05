import { prisma } from './prisma';

export type LivroLinha = {
  id: number;
  titulo: string;
  autor: string;
  disponivel: boolean;
};

export async function buscarPorId(id: number): Promise<LivroLinha | null> {
  return prisma.livro.findUnique({ where: { id } });
}

// export async function atualizarDisponibilidade(id: number, disponivel: boolean): Promise<void> {
//   await prisma.livro.update({
//     where: { id },
//     data: { disponivel }
//   });
// }
