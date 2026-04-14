import { useState } from "react"
import styled from "styled-components"

const Card = styled.div`
  border: 1px solid #ccc;
  border-radius: 12px;
  padding: 16px;
  width: 250px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  margin: 10px;
`

const Titulo = styled.h2`
  font-size: 20px;
  margin-bottom: 10px;
`

const Preco = styled.p`
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 15px;
`

const Botao = styled.button`
  padding: 10px 15px;
  border: none;
  border-radius: 8px;
  color: white;
  cursor: pointer;
  background-color: ${props => props.adicionado ? "#198754" : "#6c757d"};

  &:hover {
    opacity: 0.9;
  }
`

function CardProduto({ nome, preco }) {
  const [adicionado, setAdicionado] = useState(false)

  function handleClick() {
    setAdicionado(!adicionado)
  }

  return (
    <Card>
      <Titulo>{nome}</Titulo>
      <Preco>R$ {preco}</Preco>

      <Botao onClick={handleClick} adicionado={adicionado}>
        {adicionado ? "Adicionado" : "Adicionar ao carrinho"}
      </Botao>
    </Card>
  )
}

export default CardProduto