import { useEffect, useState } from "react";

function App() {
  const [chamados, setChamados] = useState([]);
  const [form, setForm] = useState({
    titulo: "",
    descricao: "",
    prioridade: "Baixa",
    status: "Aberto",
    responsavelId: 1,
  });

  async function fetchChamados() {
    const res = await fetch("http://localhost:3001/chamados");
    const data = await res.json();
    setChamados(data);
  }

  useEffect(() => {
    fetchChamados();
  }, []);

  async function criarChamado(e) {
    e.preventDefault();

    await fetch("http://localhost:3001/chamados", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    fetchChamados();
  }

  return (
    <div className="p-10 bg-gray-900 min-h-screen text-white">
      <h1 className="text-3xl mb-6 font-bold">Painel de Chamados</h1>

      <form onSubmit={criarChamado} className="mb-8 space-y-3">
        <input
          placeholder="Título"
          className="p-2 w-full text-black"
          onChange={(e) => setForm({ ...form, titulo: e.target.value })}
        />

        <input
          placeholder="Descrição"
          className="p-2 w-full text-black"
          onChange={(e) => setForm({ ...form, descricao: e.target.value })}
        />

        <select
          className="p-2 text-black"
          onChange={(e) => setForm({ ...form, prioridade: e.target.value })}
        >
          <option>Baixa</option>
          <option>Média</option>
          <option>Alta</option>
        </select>

        <button className="bg-blue-600 px-4 py-2 rounded">
          Criar Chamado
        </button>
      </form>

      <div className="grid gap-4">
        {chamados.map((c) => (
          <div key={c.id} className="bg-gray-800 p-4 rounded">
            <h2 className="text-xl font-bold">{c.titulo}</h2>
            <p>{c.descricao}</p>
            <span className="text-sm text-gray-400">
              {c.prioridade} • {c.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;