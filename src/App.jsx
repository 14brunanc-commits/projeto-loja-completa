import { BrowserRouter, Routes, Route } from "react-router-dom"
import { CarrinhoProvider } from "./contexts/CarrinhoContext"
import "./App.css"
import { Navigate } from "react-router-dom"
import Produtos from "./pages/Produtos"



function App() {
  return (
    <BrowserRouter>
      <CarrinhoProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Navigate to="/produtos" replace />} />
          <Route path="/produtos" element={<Produtos />} />
        </Routes>
        <Footer />
      </CarrinhoProvider>
    </BrowserRouter>
  )
}
export default App