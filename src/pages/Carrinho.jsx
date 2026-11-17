import ItemCarrinho from "../components/ItemCarrinho"
import ResumoCompra from "../components/ResumoCompra"
import { useCarrinho } from "../contexts/CarrinhoContext"
import { Link } from "react-router-dom"

function Carrinho() {
  const { itens, valorTotal } = useCarrinho()
  console.log("ITENS DO CARRINHO:", itens)
  console.log("VALOR TOTAL:", valorTotal)

  return (
    <main>
      <h1>Meu carrinho</h1>

      {itens.length === 0 ? (
        <section>
          <p>Seu carrinho está vazio.</p>
          <Link to="/produtos">Continuar comprando</Link>
        </section>
      ) : (
        <>
          <section>
            {itens.map((produto) => (
              <ItemCarrinho
                key={produto.id}
                produto={produto}
              />
            ))}
          </section>

          <ResumoCompra valorTotal={valorTotal} />

          <Link to="/pagamento">
            Finalizar compra
          </Link>
        </>
      )}
    </main>
  )
}

export default Carrinho
