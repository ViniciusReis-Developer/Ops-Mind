import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createTicket } from "../services/TicketServices";
import { useAuth } from "../contexts/AuthContext";

export default function CreateTicketPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [categoryId, setCategoryId] = useState("");
  const [teamId, setTeamId] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      alert("Usuário não autenticado.");
      return;
    }

    if (!title.trim() || !description.trim()) {
      alert("Preencha título e descrição.");
      return;
    }

    if (!categoryId || Number.isNaN(Number(categoryId))) {
      alert("Informe um category_id válido.");
      return;
    }

    if (!teamId || Number.isNaN(Number(teamId))) {
      alert("Informe um team_id válido.");
      return;
    }

    try {
      setLoading(true);

      const payload = {
        title,
        description,
        priority,
        requester_id: user.id,
        category_id: Number(categoryId),
        team_id: Number(teamId),
      };

      console.log("PAYLOAD CREATE TICKET:", payload);

      await createTicket(payload);

      alert("Chamado criado com sucesso!");
      navigate("/my-tickets");
    } catch (error: any) {
      console.error("Erro ao criar chamado:", error);
      console.log("DETALHE 422 RAW:", error?.response?.data);
      console.log(
        "DETALHE 422 JSON:",
        JSON.stringify(error?.response?.data, null, 2)
      );
      alert("Erro ao criar chamado");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Abrir Chamado
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-300">
          Preencha as informações do chamado
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl bg-white p-6 shadow dark:bg-slate-800"
      >
        <div>
          <label className="text-sm text-gray-700 dark:text-gray-200">
            Título
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="mt-1 w-full rounded-lg border p-2 dark:bg-slate-700 dark:text-white"
          />
        </div>

        <div>
          <label className="text-sm text-gray-700 dark:text-gray-200">
            Descrição
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            className="mt-1 w-full rounded-lg border p-2 dark:bg-slate-700 dark:text-white"
          />
        </div>

        <div>
          <label className="text-sm text-gray-700 dark:text-gray-200">
            Prioridade
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="mt-1 w-full rounded-lg border p-2 dark:bg-slate-700 dark:text-white"
          >
            <option value="low">Baixa</option>
            <option value="medium">Média</option>
            <option value="high">Alta</option>
          </select>
        </div>

        <div>
          <label className="text-sm text-gray-700 dark:text-gray-200">
            Categoria ID
          </label>
          <input
            type="number"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            required
            className="mt-1 w-full rounded-lg border p-2 dark:bg-slate-700 dark:text-white"
          />
        </div>

        <div>
          <label className="text-sm text-gray-700 dark:text-gray-200">
            Equipe ID
          </label>
          <input
            type="number"
            value={teamId}
            onChange={(e) => setTeamId(e.target.value)}
            required
            className="mt-1 w-full rounded-lg border p-2 dark:bg-slate-700 dark:text-white"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-60"
        >
          {loading ? "Criando..." : "Criar Chamado"}
        </button>
      </form>
    </div>
  );
}