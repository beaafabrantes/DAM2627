import { useState } from "react";

function CartaoFilme(props) {
  const [mostrarDetalhes, setMostrarDetalhes] = useState(false);

  function alternarDetalhes() {
    setMostrarDetalhes(!mostrarDetalhes);
  }

  return (
    <li className="cartao-filme">
      <img src={props.filme.imagem} alt={"Ilustração de " + props.filme.titulo} />
      <div className="cartao-conteudo">
        <p className="genero">{props.filme.genero}</p>
        <h3>{props.filme.titulo}</h3>
        <button type="button" onClick={alternarDetalhes} aria-expanded={mostrarDetalhes}>
          {mostrarDetalhes ? "Ocultar detalhes" : "Ver detalhes"}
        </button>
        {/* A descrição só aparece quando o estado é true. */}
        {mostrarDetalhes && <p className="descricao">{props.filme.descricao}</p>}
      </div>
    </li>
  );
}

export default CartaoFilme;
