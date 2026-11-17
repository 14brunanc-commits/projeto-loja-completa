import { Link } from "react-router-dom"
import { useCarrinho } from "../contexts/CarrinhoContext"

function Header() {
  const { quantidadeTotal } = useCarrinho()

  return (
    <header>
      <Link to="/produtos">
        <h2>Fit Store</h2>
      </Link>

      <nav>
        <Link to="/produtos">Produtos</Link>

        <Link to="/carrinho">
          Carrinho ({quantidadeTotal})
        </Link>
      </nav>
    </header>
  )
}

export default Header
