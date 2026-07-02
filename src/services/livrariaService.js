import api from './api.js'
import { books as localBooks } from '../data/books.js'

export function getLivros() {
  return api.get('/livros')
}

export function getAutores() {
  return api.get('/autores')
}

export function getUsuarios() {
  return api.get('/usuarios')
}

function getLocalImage(raw) {
  if (!raw) {
    return undefined
  }

  return (
    localBooks.find(
      (book) => book.id === raw.id || book.title === raw.titulo || book.title === raw.title,
    )?.image
  )
}

export function normalizeLivro(raw) {
  const authorName = raw.autor && typeof raw.autor === 'object' ? raw.autor.nome : raw.autor
  return {
    id: raw.id,
    title: raw.titulo ?? raw.title ?? 'Título desconhecido',
    author: authorName ?? 'Autor desconhecido',
    category: raw.categoria ?? raw.genre ?? 'Sem categoria',
    price: Number(raw.preco?.valor ?? raw.price ?? 0) || 0,
    description: raw.descricao ?? raw.description ?? '',
    image:
      raw.imagem ??
      raw.image ??
      getLocalImage(raw) ??
      'https://via.placeholder.com/260x340/8b5cf6/ffffff?text=Sem+imagem',
    year: raw.ano ?? raw.year ?? '',
  }
}
