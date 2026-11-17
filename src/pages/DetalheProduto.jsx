import { useParams, Link } from "react-router-dom"
import { produtos } from "../data/produtos"

function DetalheProduto() {
  const { id } = useParams()

  const produto = produtos.find(
    (item) => item.id === Number(id)
  )

  if (!produto) {
    return (
      <main>
        <h1>Produto não encontrado</h1>
        <Link to="/produtos">Voltar aos produtos</Link>
      </main>
    )
  }

  return (
    <main>
      <Link to="/produtos">← Voltar aos produtos</Link>

      <article>
        <img
          src={produto.imagem}
          alt={produto.nome}
          width="300"
        />

        <h1>{produto.nome}</h1>
        <p>{produto.categoria}</p>
        <p>{produto.descricao}</p>

        <strong>
          {produto.preco.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </strong>
      </article>
    </main>
  )
}

export default DetalheProduto