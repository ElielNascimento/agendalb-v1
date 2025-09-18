import React, { useEffect, useState } from "react";
import './App.css';

const API_BASE = "http://localhost:8080/api";

export default function App() {
  return (
    <div className="container">
      {/* Cabeçalho */}
      <header className="header">
        <h1>Agendamento de Laboratórios</h1>
        <p>Frontend simples em React + CSS puro — Integra com Spring Boot</p>
      </header>

      {/* Cards */}
      <main className="grid">
        <div className="card">
          <UsersCard />
        </div>
        <div className="card">
          <LabsCard />
        </div>
        <div className="card">
          <AgendamentosCard />
        </div>
      </main>

      <footer>
        Desenvolvido para testes — integre autenticação e validações em produção.
      </footer>
    </div>
  );
}

/* ===================== USUÁRIOS ===================== */
function UsersCard() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ nome: "", email: "", tipo: "PROFESSOR" });
  const [loading, setLoading] = useState(false);

  useEffect(() => fetchUsers(), []);
  function fetchUsers() {
    fetch(`${API_BASE}/usuarios`)
      .then(r => r.json())
      .then(setUsers)
      .catch(err => console.error(err));
  }

  function submit(e) {
    e.preventDefault();
    setLoading(true);
    fetch(`${API_BASE}/usuarios`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
      .then(r => r.json())
      .then(() => { setForm({ nome: "", email: "", tipo: "PROFESSOR" }); fetchUsers(); })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }

  return (
    <div>
      <h2>Usuários</h2>

      <form onSubmit={submit}>
        <input
          required
          placeholder="Nome"
          value={form.nome}
          onChange={e => setForm({ ...form, nome: e.target.value })}
        />
        <input
          required
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        <select
          value={form.tipo}
          onChange={e => setForm({ ...form, tipo: e.target.value })}
        >
          <option value="PROFESSOR">PROFESSOR</option>
          <option value="COORDENADOR">COORDENADOR</option>
        </select>
        <button type="submit" disabled={loading}>
          {loading ? "Salvando..." : "Criar Usuário"}
        </button>
      </form>

      <div className="list">
        {users.length === 0 ? (
          <p>Nenhum usuário encontrado.</p>
        ) : (
          users.map(u => (
            <div key={u.id} className="list-item">
              <div>
                <div>{u.nome}</div>
                <div>{u.email} • {u.tipo}</div>
              </div>
              <div>#{u.id}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ===================== LABS ===================== */
function LabsCard() {
  const [labs, setLabs] = useState([]);
  const [form, setForm] = useState({ nome: "", capacidade: 20 });
  const [loading, setLoading] = useState(false);

  useEffect(() => fetchLabs(), []);
  function fetchLabs() {
    fetch(`${API_BASE}/laboratorios`)
      .then(r => r.json())
      .then(setLabs)
      .catch(err => console.error(err));
  }

  function submit(e) {
    e.preventDefault();
    setLoading(true);
    fetch(`${API_BASE}/laboratorios`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
      .then(r => r.json())
      .then(() => { setForm({ nome: "", capacidade: 20 }); fetchLabs(); })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }

  return (
    <div>
      <h2>Laboratórios</h2>

      <form onSubmit={submit}>
        <input
          required
          placeholder="Nome do laboratório"
          value={form.nome}
          onChange={e => setForm({ ...form, nome: e.target.value })}
        />
        <input
          required
          type="number"
          min={1}
          placeholder="Capacidade"
          value={form.capacidade}
          onChange={e => setForm({ ...form, capacidade: Number(e.target.value) })}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Salvando..." : "Criar Laboratório"}
        </button>
      </form>

      <div className="list">
        {labs.length === 0 ? (
          <p>Nenhum laboratório encontrado.</p>
        ) : (
          labs.map(l => (
            <div key={l.id} className="list-item">
              <div>
                <div>{l.nome}</div>
                <div>Capacidade: {l.capacidade}</div>
              </div>
              <div>#{l.id}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ===================== AGENDAMENTOS ===================== */
function AgendamentosCard() {
  const [agendamentos, setAgendamentos] = useState([]);
  const [users, setUsers] = useState([]);
  const [labs, setLabs] = useState([]);
  const [form, setForm] = useState({ data: "", horaInicio: "08:00", horaFim: "09:00", descricao: "", usuarioId: "", laboratorioId: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => fetchAll(), []);
  function fetchAll() {
    fetch(`${API_BASE}/agendamentos`).then(r => r.json()).then(setAgendamentos).catch(console.error);
    fetch(`${API_BASE}/usuarios`).then(r => r.json()).then(setUsers).catch(console.error);
    fetch(`${API_BASE}/laboratorios`).then(r => r.json()).then(setLabs).catch(console.error);
  }

  function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const payload = {
      data: form.data,
      horaInicio: form.horaInicio,
      horaFim: form.horaFim,
      descricao: form.descricao,
      usuario: { id: Number(form.usuarioId) },
      laboratorio: { id: Number(form.laboratorioId) }
    };

    fetch(`${API_BASE}/agendamentos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
      .then(async res => {
        if (!res.ok) {
          const txt = await res.text();
          throw new Error(txt || `Erro ${res.status}`);
        }
        return res.json();
      })
      .then(() => {
        setForm({ data: "", horaInicio: "08:00", horaFim: "09:00", descricao: "", usuarioId: "", laboratorioId: "" });
        fetchAll();
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }

  async function deletar(id) {
    if (!window.confirm("Deseja realmente deletar este agendamento?")) return;
    await fetch(`${API_BASE}/agendamentos/${id}`, { method: "DELETE" });
    fetchAll();
  }

  return (
    <div>
      <h2>Agendamentos</h2>

      <form onSubmit={submit}>
        <input type="date" required value={form.data} onChange={e => setForm({ ...form, data: e.target.value })} />
        <input type="time" required value={form.horaInicio} onChange={e => setForm({ ...form, horaInicio: e.target.value })} />
        <input type="time" required value={form.horaFim} onChange={e => setForm({ ...form, horaFim: e.target.value })} />
        <select required value={form.usuarioId} onChange={e => setForm({ ...form, usuarioId: e.target.value })}>
          <option value="">-- Selecione o usuário --</option>
          {users.map(u => <option key={u.id} value={u.id}>{u.nome} ({u.tipo})</option>)}
        </select>
        <select required value={form.laboratorioId} onChange={e => setForm({ ...form, laboratorioId: e.target.value })}>
          <option value="">-- Selecione o laboratório --</option>
          {labs.map(l => <option key={l.id} value={l.id}>{l.nome}</option>)}
        </select>
        <input placeholder="Descrição" value={form.descricao} onChange={e => setForm({ ...form, descricao: e.target.value })} />
        {error && <div style={{color:"red", marginBottom:"10px"}}>{error}</div>}
        <button type="submit" disabled={loading}>{loading ? "Salvando..." : "Agendar"}</button>
      </form>

      <div className="list">
        {agendamentos.length === 0 ? (
          <p>Nenhum agendamento.</p>
        ) : (
          agendamentos.map(a => (
            <div key={a.id} className="list-item">
              <div>
                <div>{a.data} • {a.horaInicio} - {a.horaFim}</div>
                <div>Lab: {a.laboratorio?.nome || '—'} • Professor: {a.usuario?.nome || '—'}</div>
                <div style={{fontSize:"0.8rem", color:"#4B5563"}}>{a.descricao}</div>
              </div>
              <button onClick={() => deletar(a.id)}>Deletar</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
