import { useState } from 'react';
import './FormTodo.css';

export default function FormTodo({ onAdicionarTarefa }) {

  const [tarefaInput, setTarefaInput] = useState('');
  const [mensagem, setMensagem] = useState('');

  function handleSubmit(e) {
    e.preventDefault();

    if(!tarefaInput) {
      setMensagem('Informe um valor para tarefa');
      return;
    }

    setTarefaInput('');
    setMensagem('');

    onAdicionarTarefa(tarefaInput);
  }

  return (
    <section>
      <form onSubmit={handleSubmit}>
        <div>
          <input 
            type="text"
            placeholder='Informe a tarefa...'
            value={tarefaInput}
            onChange={(e) => setTarefaInput(e.target.value)}
          />
        </div>
        <div>
          {mensagem && (
            <p style={{ color: 'red', margin: '5px 0' }}>{mensagem}</p>
          )}
        </div>
        <div>
          <button type='submit'>Cadastrar</button>
        </div>
      </form>
    </section>
  )
}
