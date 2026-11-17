import { createContext, useContext, useState } from "react"

const CarrinhoContext = createContext()

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([])

  function adicionarItem(produto) {
    console.log("PRODUTO RECEBIDO:", produto)
    console.log("PREÇO RECEBIDO:", produto.preco)
    setItens((itensAtuais) => {
      const itemExistente = itensAtuais.find(
        (item) => item.id === produto.id
      )

      if (itemExistente) {
        return itensAtuais.map((item) =>
          item.id === produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item
        )
      }

      return [...itensAtuais, { ...produto, quantidade: 1 }]
    })
  }

  function alterarQuantidade(id, quantidade) {
    setItens((itensAtuais) =>
      itensAtuais.map((item) =>
        item.id === id
          ? { ...item, quantidade: Math.max(1, quantidade) }
          : item
      )
    )
  }

  function removerItem(id) {
    setItens((itensAtuais) =>
      itensAtuais.filter((item) => item.id !== id)
    )
  }

  function limparCarrinho() {
    setItens([])
  }

  const quantidadeTotal = itens.reduce(
    (total, item) => total + item.quantidade,
    0
  )

  const valorTotal = itens.reduce(
    (total, item) => total + item.preco * item.quantidade,
    0
  )

  return (
    <CarrinhoContext.Provider
      value={{
        itens,
        adicionarItem,
        alterarQuantidade,
        removerItem,
        limparCarrinho,
        quantidadeTotal,
        valorTotal,
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  )
}

export function useCarrinho() {
  return useContext(CarrinhoContext)
}