import { formatarMoeda } from "../utils/formatarMoeda"

function ResumoCompra({ valorTotal }) {
  return (
    <section>
      <h2>Resumo da compra</h2>
      <p>Total: {formatarMoeda(valorTotal)}</p>
    </section>
  )
}

export default ResumoCompra
