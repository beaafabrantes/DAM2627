import { useState } from "react";
import Cabecalho from "./components/cabeçalho.jsx";
import CartaoFilme from "./components/CartaoFilme.jsx";
import FormularioFilme from "./components/FormularioFilme.jsx";
import { FILMES_INICIAIS } from "./data.js";

function App() {
  // O estado guarda a lista que aparece no ecrã.
  const [filmes, setFilmes] = useState(FILMES_INICIAIS);

  function adicionarFilme(novoFilme) {
    setFilmes((anteriores) => [...anteriores, novoFilme]);
  }

  return (
    <>
      <Cabecalho />
      <main id="inicio" className="conteudo-principal">
        <section className="apresentacao">
          <h1>A tua próxima sessão começa aqui.</h1>
          <p>Explora filmes e cria a tua coleção.</p>
        </section>

        <section id="filmes" className="secao">
          <h2>Os meus filmes</h2>
          <p>{filmes.length} filmes na coleção. Abre um cartão para saber mais.</p>
          <ul className="lista-filmes">
            {filmes.map((filme) => (
              <CartaoFilme key={filme.id} filme={filme} />
            ))}
          </ul>
        </section>

        <section id="adicionar-filme" className="secao">
          <h2>Adicionar novo filme</h2>
          <p>Nesta versão, os filmes adicionados ficam guardados apenas enquanto a página estiver aberta.</p>
          <FormularioFilme onAdicionar={adicionarFilme} />
        </section>
      </main>
      <footer>CineLista · Projeto de Desenvolvimento de Aplicações Multimédia</footer>
    </>
  );
}

export default App;
