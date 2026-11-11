import { useState } from "react";

function FormularioFilme(props) {
  const [titulo, setTitulo] = useState("");
  const [genero, setGenero] = useState("Aventura");
  const [descricao, setDescricao] = useState("");
  const [mensagem, setMensagem] = useState("");

  function guardarFilme(event) {
    event.preventDefault();

    if (titulo.trim() === "" || descricao.trim() === "") {
      setMensagem("Preenche o título e a descrição.");
      return;
    }

    const novoFilme = {
      id: crypto.randomUUID(),
      titulo: titulo.trim(),
      genero: genero,
      descricao: descricao.trim(),
      imagem: "/imagens/cinema.svg"
    };

    // Esta prop chama a função do App que atualiza a lista.
    props.onAdicionar(novoFilme);
    setTitulo("");
    setGenero("Aventura");
    setDescricao("");
    setMensagem("Filme adicionado à coleção!");
  }

  return (
    <form className="formulario-filme" onSubmit={guardarFilme}>
      <label htmlFor="titulo">Título</label>
      <input id="titulo" type="text" required maxLength={100}
        value={titulo} onChange={(event) => setTitulo(event.target.value)} />

      <label htmlFor="genero">Género</label>
      <select id="genero" value={genero} onChange={(event) => setGenero(event.target.value)}>
        <option value="Aventura">Aventura</option>
        <option value="Comédia">Comédia</option>
        <option value="Drama">Drama</option>
        <option value="Animação">Animação</option>
        <option value="Ficção científica">Ficção científica</option>
      </select>

      <label htmlFor="descricao">Descrição</label>
      <textarea id="descricao" rows={4} required maxLength={1000}
        value={descricao} onChange={(event) => setDescricao(event.target.value)} />

      <button type="submit">Guardar filme</button>
      <p className="mensagem" role="status">{mensagem}</p>
    </form>
  );
}

export default FormularioFilme;
