import { formatarMoeda } from "../utils/formatarMoeda"
import { useCarrinho } from "../contexts/CarrinhoContext"

function ItemCarrinho({ produto }) {
  const { alterarQuantidade, removerItem } = useCarrinho()

  const subtotal = produto.preco * produto.quantidade

  return (
    <article>
      <h2>{produto.nome}</h2>

      <p>Preço unitário: {formatarMoeda(produto.preco)}</p>

      <div>
        <button
          onClick={() =>
            alterarQuantidade(produto.id, produto.quantidade - 1)
          }
          disabled={produto.quantidade === 1}
        >
          -
        </button>

        <span> Quantidade: {produto.quantidade} </span>

        <button
          onClick={() =>
            alterarQuantidade(produto.id, produto.quantidade + 1)
          }
        >
          +
        </button>
      </div>

      <p>Subtotal: {formatarMoeda(subtotal)}</p>

      <button onClick={() => removerItem(produto.id)}>
        Remover produto
      </button>
    </article>
  )
}

export default ItemCarrinho
