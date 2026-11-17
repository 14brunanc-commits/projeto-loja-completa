
import { Link } from "react-router-dom"
import { useEffect } from "react"
import { useCarrinho } from "../contexts/CarrinhoContext"

function Sucesso() {
  const { limparCarrinho } = useCarrinho()

  useEffect(() => {
    limparCarrinho()
  }, [])

  return (
    <main>
      <h1>Compra aprovada!</h1>

      <p>Sua compra foi realizada com sucesso.</p>

      <Link to="/carrinho">
        Voltar para o carrinho
      </Link>
    </main>
  )
}

export default Sucesso
