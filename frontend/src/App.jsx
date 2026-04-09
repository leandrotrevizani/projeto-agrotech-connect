// frontend/src/App.jsx
import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [startups, setStartups] = useState([]);
  const [nome, setNome] = useState('');
  const [especialidade, setEspecialidade] = useState('');
  const [anoAbertura, setAnoAbertura] = useState('');

  const [selectedStartup, setSelectedStartup] = useState(null);
  const [editandoId, setEditandoId] = useState(null);

  const API_URL = 'http://localhost:3000/startups';
  const ANO_ATUAL = new Date().getFullYear();

  useEffect(() => {
    fetch(API_URL).then(res => res.json()).then(setStartups);
  }, []);

  const salvar = (e) => {
    e.preventDefault();
    if (!anoAbertura || anoAbertura < 1900 || anoAbertura > ANO_ATUAL) {
      alert(`Por favor, insira um ano válido entre 1900 e ${ANO_ATUAL}.`);
      return;
    }

    const dados = { nome, especialidade, anoAbertura: Number(anoAbertura) };

    if (editandoId) {
      fetch(`${API_URL}/${editandoId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
      })
        .then(res => res.json())
        .then(dadoAtualizado => {
          setStartups(startups.map(s => s.id === editandoId ? dadoAtualizado : s));
          cancelarEdicao();
        });
    } else {
      fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados)
      })
        .then(res => res.json())
        .then(dado => {
          setStartups([...startups, dado]);
          limparForm();
        });
    }
  };

  const prepararEdicao = (s, e) => {
    e.stopPropagation();
    setEditandoId(s.id);
    setNome(s.nome);
    setEspecialidade(s.especialidade);
    setAnoAbertura(s.anoAbertura);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelarEdicao = () => {
    setEditandoId(null);
    limparForm();
  };

  const limparForm = () => {
    setNome(''); setEspecialidade(''); setAnoAbertura('');
  };

  const deletar = (id, e) => {
    e.stopPropagation();
    if (window.confirm("🗑️ Deseja realmente excluir esta startup definitivamente?")) {
      fetch(`${API_URL}/${id}`, { method: 'DELETE' })
        .then(() => setStartups(startups.filter(s => s.id !== id)));
    }
  };

  return (
    <div className="agro-app-container">
      <header className="agro-header">
        <div className="container-proporcional">
          <h1>AgroTech Connect</h1>
          <p>Painel do Produtor Rural</p>
        </div>
      </header>

      <main className="agro-main container-proporcional">
        <section className="agro-form-box">
          <h2>
            {editandoId ? "Editar Cadastro" : "Novo Cadastro de Startup"}
          </h2>
          <form onSubmit={salvar} className="agro-inputs-row">
            <input
              placeholder="Nome da Startup"
              value={nome}
              onChange={e => setNome(e.target.value)}
              required
            />
            <input
              placeholder="Especialidade"
              value={especialidade}
              onChange={e => setEspecialidade(e.target.value)}
              required
            />
            <input
              type="number"
              placeholder="Ano"
              min="1900"
              max={ANO_ATUAL}
              value={anoAbertura}
              onChange={e => setAnoAbertura(e.target.value)}
              required
              style={{ flex: '0 1 120px' }}
            />
            <button type="submit" className="btn-agro-submit">
              {editandoId ? "Atualizar" : "Cadastrar"}
            </button>
            {editandoId && (
              <button type="button" onClick={cancelarEdicao} className="btn-cancelar">
                Cancelar
              </button>
            )}
          </form>
        </section>

        <div className="agro-grid">
          {startups.map((s, index) => (
            <div
              key={s.id}
              className="agro-card fade-in"
              style={{ animationDelay: `${index * 0.08}s` }}
              onClick={() => setSelectedStartup(s)}
            >
              <h3>{s.nome}</h3>
              <p><strong>Ramo:</strong> {s.especialidade}</p>
              <p className="agro-card-year">Atuando desde {s.anoAbertura}</p>

              <div className="agro-card-btns-grid">
                <button
                  className="btn-agro-action edit"
                  onClick={(e) => prepararEdicao(s, e)}
                >
                  Editar
                </button>
                <button
                  className="btn-agro-action delete"
                  onClick={(e) => deletar(s.id, e)}
                >
                  Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {selectedStartup && (
        <div className="modal-overlay" onClick={() => setSelectedStartup(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedStartup(null)}>&times;</button>
            <h2 style={{ color: 'var(--agro-green)', marginBottom: '30px' }}>{selectedStartup.nome}</h2>
            <div className="modal-body" style={{ textAlign: 'left', lineHeight: '1.8' }}>
              <p><strong>Setor de Atuação:</strong> {selectedStartup.especialidade}</p>
              <p><strong>Fundação:</strong> {selectedStartup.anoAbertura}</p>
              <p style={{ fontStyle: 'italic', color: '#888', marginTop: '30px' }}>Toque fora desta caixa para fechar os detalhes.</p>
            </div>
          </div>
        </div>
      )}

      <footer className="agro-footer">
        <div className="container-proporcional">
          <p>Desenvolvido por <strong>Leandro Trevizani</strong> |  REGES Ribeirão Preto</p>
          <p>&copy; 2026 - Todos os direitos reservados</p>
        </div>
      </footer>
    </div>
  );
}

export default App;