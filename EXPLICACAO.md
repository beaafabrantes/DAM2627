# Como funciona a CineLista

Lê os ficheiros por esta ordem: data.js, CartaoFilme.jsx, FormularioFilme.jsx e App.jsx. O código usa os padrões dos exemplos CoreConcept, Detalhes e CatalogoMultimedia das aulas.

## 1. Os dados: data.js

FILMES_INICIAIS é um array. Cada elemento é um objeto com id, titulo, genero, descricao e imagem. É a mesma ideia do array CORE_CONCEPTS das aulas.

## 2. O cartão: CartaoFilme.jsx

Um componente é uma função que devolve JSX. Criamos um CartaoFilme por cada filme.

`props.filme` contém o objeto que o App enviou ao cartão. As props permitem passar informação de um componente para outro.

```jsx
const [mostrarDetalhes, setMostrarDetalhes] = useState(false);
```

mostrarDetalhes começa em false. setMostrarDetalhes atualiza esse valor e faz o React atualizar a interface. Ao clicar, `!mostrarDetalhes` troca false por true ou true por false.

```jsx
{mostrarDetalhes && <p>{props.filme.descricao}</p>}
```

O parágrafo só aparece se mostrarDetalhes for true. É o mesmo padrão do componente Detalhes das aulas. Cada cartão tem o seu próprio estado.

O operador ternário `condicao ? valorSeVerdadeiro : valorSeFalso` muda o texto entre Ocultar detalhes e Ver detalhes. aria-expanded informa tecnologias de apoio de que os detalhes estão abertos ou fechados.

## 3. O formulário: FormularioFilme.jsx

Cada campo tem um estado. `value={titulo}` mostra o valor guardado. `onChange` atualiza esse valor com `event.target.value`, que é o texto introduzido. Por isso se chama campo controlado.

Quando se submete o formulário, onSubmit chama guardarFilme:

1. `event.preventDefault()` impede o recarregamento da página.
2. `trim()` remove espaços no início e no fim. Se título ou descrição ficarem vazios, mostra uma mensagem e termina com return.
3. Cria o objeto novoFilme. `crypto.randomUUID()` gera um identificador único, como no exemplo das aulas.
4. `props.onAdicionar(novoFilme)` chama a função que o App passou ao formulário.
5. Limpa os campos e mostra uma mensagem de sucesso.

`required` também ativa a validação normal do navegador. `maxLength` limita o tamanho do texto. `role="status"` permite anunciar a mensagem a quem usa leitor de ecrã.

## 4. A aplicação: App.jsx

```jsx
const [filmes, setFilmes] = useState(FILMES_INICIAIS);
```

filmes guarda a lista atual. Inicialmente contém os três exemplos de data.js.

```jsx
setFilmes((anteriores) => [...anteriores, novoFilme]);
```

anteriores é a lista mais recente. `...anteriores` copia os filmes existentes para um novo array. novoFilme é colocado no fim. Não alteramos diretamente o array antigo.

```jsx
{filmes.map((filme) => (
  <CartaoFilme key={filme.id} filme={filme} />
))}
```

map percorre o array e devolve um cartão por filme. key é um identificador estável que ajuda o React a reconhecer cada elemento. key é usada pelo React; não é uma prop normal disponível no cartão.

```jsx
<FormularioFilme onAdicionar={adicionarFilme} />
```

Aqui passamos uma função através de uma prop. O formulário recolhe os dados e chama essa função. O App atualiza a lista e o React volta a apresentar os cartões.

## Perguntas para treinar a defesa

- Onde está guardada a lista? No estado filmes do App.
- Porque usamos props? Para passar dados ou funções entre componentes.
- Porque não usar só uma variável normal? Alterar uma variável normal não pede ao React para atualizar a interface.
- Como se escondem os detalhes? O estado passa a false e a condição deixa de apresentar o parágrafo.
- Porque é necessário preventDefault? Para evitar a submissão normal do navegador, que recarregaria a página.
- O que acontece ao atualizar a página? Os filmes adicionados desaparecem, porque só estão na memória da aplicação.
- Para que serve a media query? Para aplicar estilos diferentes conforme a largura do ecrã.

## O que foi corrigido no cabeçalho

O nome declarado era Cabeçalho, mas o export usava Cabecalho. Agora ambos usam Cabecalho. As classes do JSX também passaram a corresponder às classes sem cedilha que já existiam no CSS.
