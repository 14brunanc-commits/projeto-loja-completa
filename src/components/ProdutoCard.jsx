import PropTypes from "prop-types"
import { Link } from "react-router-dom"

function ProdutoCard({ produto, onAdicionar }) {
  return (
    <article>
      <img
        src={produto.imagem}
        alt={produto.nome}
        width="200"
      />

      <h2>{produto.nome}</h2>
      <p>{produto.categoria}</p>

      <p>
        {produto.preco.toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        })}
      </p>

      <Link to={`/produtos/${produto.id}`}>
        Ver detalhes
      </Link>

      <button onClick={() => onAdicionar(produto)}>
        Adicionar ao carrinho
      </button>
    </article>
  )
}

ProdutoCard.propTypes = {
  produto: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    nome: PropTypes.string.isRequired,
    categoria: PropTypes.string.isRequired,
    preco: PropTypes.number.isRequired,
    imagem: PropTypes.string.isRequired,
  }).isRequired,
  onAdicionar: PropTypes.func.isRequired,
}

export default ProdutoCard
