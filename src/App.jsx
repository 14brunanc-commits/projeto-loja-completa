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
    <div>HelloWorld</div>
  )
}
export default App