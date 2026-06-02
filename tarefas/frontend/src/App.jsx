import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [novaTarefa, setNovaTarefa] = useState('');
  const API_URL = 'http://localhost:3001/api/tarefas';

  // Executa assim que a tela carrega (READ do CRUD)
  useEffect(() => {
    buscarTarefas();
  }, []);

  const buscarTarefas = async () => {
    const resposta = await fetch(API_URL);
    const dados = await resposta.json();
    setTarefas(dados);
  };

  // Envia uma nova tarefa para o banco (CREATE do CRUD)
  const adicionarTarefa = async (e) => {
    e.preventDefault();
    if (!novaTarefa.trim()) return;

    const resposta = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo: novaTarefa })
    });

    if (resposta.ok) {
      setNovaTarefa('');
      buscarTarefas(); // Atualiza a lista na tela
    }
  };

  // Altera o status de concluído (UPDATE do CRUD)
  const alternarConclusao = async (id, statusAtual) => {
    const novoStatus = statusAtual === 1 ? 0 : 1;

    const resposta = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ concluida: novoStatus })
    });

    if (resposta.ok) {
      buscarTarefas();
    }
  };

  // Exclui uma tarefa (DELETE do CRUD)
  const deletarTarefa = async (id) => {
    const resposta = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    });

    if (resposta.ok) {
      buscarTarefas();
    }
  };

  return (
    <div className="container">
      <h1>Cadastro de Tarefas</h1>
      
      {/* Formulário de Criação */}
      <form onSubmit={adicionarTarefa} className="form-tarefa">
        <input 
          type="text" 
          placeholder="Digite uma nova tarefa..." 
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
        />
        <button type="submit">Adicionar</button>
      </form>

      {/* Listagem das tarefas vindas do SQLite */}
      <ul className="lista-tarefas">
        {tarefas.map((tarefa) => (
          <li 
            key={tarefa.id} 
            className={`item-tarefa ${tarefa.concluida === 1 ? 'concluida' : ''}`}
          >
            <span onClick={() => alternarConclusao(tarefa.id, tarefa.concluida)}>
              {tarefa.titulo}
            </span>
            <button 
              className="btn-deletar" 
              onClick={() => deletarTarefa(tarefa.id)}
            >
              Excluir
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}