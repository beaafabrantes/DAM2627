import "./cabeçalho.css";

function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="cabecalho-conteudo">
        <a className="logotipo" href="#inicio" aria-label="CineLista — início">
          Cine<span>Lista</span>
        </a>

        <nav className="navegacao" aria-label="Navegação principal">
          <a className="navegacao-link" href="#inicio">
            Início
          </a>

          <a className="navegacao-link" href="#filmes">
            Os meus filmes
          </a>
        </nav>

        <a className="botao-adicionar" href="#adicionar-filme">
          <span aria-hidden="true">+</span>
          Adicionar filme
        </a>
      </div>
    </header>
  );
}

export default Cabecalho;