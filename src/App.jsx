import { BrowserRouter, Routes, Route } from "react-router-dom"
import { CarrinhoProvider } from "./contexts/CarrinhoContext"
import "./App.css"
import Carrinho from "./pages/Carrinho"
import Pagamento from "./pages/Pagamento"
import Sucesso from "./pages/Sucesso"
import Falha from "./pages/Falha"
import { Navigate } from "react-router-dom"
import Produtos from "./pages/Produtos"
import DetalheProduto from "./pages/DetalheProduto"
import Header from "./components/Header"
import Footer from "./components/Footer"

function App() {
  return (
    <BrowserRouter>
      <CarrinhoProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Navigate to="/produtos" replace />} />
          <Route path="/produtos" element={<Produtos />} />
          <Route path="/produtos/:id" element={<DetalheProduto />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route path="/pagamento" element={<Pagamento />} />
          <Route path="/sucesso" element={<Sucesso />} />
          <Route path="/falha" element={<Falha />} />
          <Route path="*" element={<h1>Página não encontrada</h1>} />
        </Routes>
        <Footer />
      </CarrinhoProvider>
    </BrowserRouter>
  )
}
export default App