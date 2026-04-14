import CardProduto from './components/CardProduto'

function App() {
  return (
    <>
      <h1 style={{ textAlign: "center" }}>Cardápio</h1>

      <div style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap"
      }}>
        <CardProduto nome="Hambúrguer Artesanal" preco={29.90} />
        <CardProduto nome="Pizza Calabresa" preco={49.90} />
        <CardProduto nome="Combo Sushi" preco={95.90} />
      </div>
    </>
  )
}

export default App