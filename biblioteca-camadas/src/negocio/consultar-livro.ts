import { buscarPorId } from '../persistencia/livro-repo';

export type Consulta = {
  titulo: string;
  autor: string;
  situacao: string;
};

export async function consultarLivro(id: number): Promise<Consulta> {
  const linha = await buscarPorId(id);
  if (linha === null) {
    throw new Error(`livro ${id} não existe`);
  }
  return {
    titulo: linha.titulo,
    autor: linha.autor,
    situacao: linha.disponivel ? 'disponível' : 'emprestado'
  };
}
