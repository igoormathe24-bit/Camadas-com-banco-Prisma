// import { buscarPorId, atualizarDisponibilidade } from '../persistencia/livro-repo';
//
// export async function emprestarLivro(id: number): Promise<string> {
//   const linha = await buscarPorId(id);
//   if (linha === null) {
//     throw new Error(`livro ${id} não existe`);
//   }
//   if (!linha.disponivel) {
//     throw new Error(`${linha.titulo} já está emprestado`);
//   }
//   await atualizarDisponibilidade(id, false);
//   return `${linha.titulo} emprestado`;
// }
