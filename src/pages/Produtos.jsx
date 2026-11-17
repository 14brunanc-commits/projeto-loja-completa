import { useState, useMemo } from "react"
import { produtos } from "../data/produtos"
import ProdutoCard from "../components/ProdutoCard"
import { filtrarProdutos } from "../utils/busca"
import { useCarrinho } from "../contexts/CarrinhoContext"
import { Link } from "react-router-dom"

function Produtos() {
    const { adicionarItem, itens } = useCarrinho()
    console.log("PRODUTOS NO CARRINHO:", itens)
    const [termo, setTermo] = useState("")

    const produtosFiltrados = useMemo(
        () => filtrarProdutos(produtos, termo),
        [termo]
    )

    if (produtos.length === 0) {
        return <p>Nenhum produto disponível.</p>
    }

    return (
        <main>
            <h1>Produtos</h1>
            <Link to="/carrinho">Ver meu carrinho</Link>
            <input
                type="text"
                placeholder="Buscar produto..."
                value={termo}
                onChange={(e) => setTermo(e.target.value)}
            />

            {produtosFiltrados.length === 0 ? (
                <>
                    <p>Nenhum produto encontrado</p>
                    <button onClick={() => setTermo("")}>
                        Limpar busca
                    </button>
                </>
            ) : (
                <div className="grade-produtos">
                    {produtosFiltrados.map((produto) => (
                        <ProdutoCard
                            key={produto.id}
                            produto={produto}
                            onAdicionar={adicionarItem}
                        />
                    ))}
                </div>
            )
            }
        </main>
    )
}

export default Produtos
