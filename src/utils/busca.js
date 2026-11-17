export function filtrarProdutos(produtos, termo) {
  return produtos.filter((produto) =>
    produto.nome.toLowerCase().includes(termo.toLowerCase())
  )
}