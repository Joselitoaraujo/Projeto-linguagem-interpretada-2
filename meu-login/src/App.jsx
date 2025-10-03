/*import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
*/

import { useState } from "react";
import users from "./users";
import products from "./products";

function App() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [logado, setLogado] = useState(false);
  const [produtos, setProdutos] = useState(products);

  function fazerLogin(e) {
    e.preventDefault();
    const user = users.find((u) => u.email === email && u.senha === senha);

    if (user) {
      alert("Usuário logado com sucesso!");
      setLogado(true);
    } else {
      alert("Email ou senha inválido");
    }
  }

  function removerProduto(id) {
    const novaLista = produtos.filter((p) => p.id !== id);
    setProdutos(novaLista);
  }

  if (!logado) {
    return (
      <div className="container">
        <div className="left-container">
          <h1>👋 Welcome!</h1>
          <p>Enter your email and password to access the system!</p>
        </div>

        <div className="right-container">
          <h2>Login</h2>
          <form onSubmit={fazerLogin}>
            <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} required
            />
            <input type="password" placeholder="Senha" onChange={(e) => setSenha(e.target.value)} required
            />
            <button type="submit">Entrar</button>
          </form>
        </div>
    </div>
  );
  }

  return (
    <div className="container">
      <div className="logo">🛒</div>
      <h2>Lista de Produtos</h2>
      <div className="tabela">
        <div className="cabecalho">
          <div className="dados">ID</div>
          <div className="dados">Nome</div>
          <div className="dados">Preço</div>
          <div className="dados">Ação</div>
        </div>
        {produtos.length === 0 ? (
          <div className="Line">
            <div className="dados" style={{ width: "100%" }}>
              Nenhum produto restante.
            </div>
          </div>
        ) : (
          produtos.map((p) => (
            <div className="Line" key={p.id}>
              <div className="dados">{p.id}</div>
              <div className="dados">{p.nome}</div>
              <div className="dados">R$ {p.preco}</div>
              <div className="dados">
                <button onClick={() => removerProduto(p.id)}>Remover</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}


export default App;