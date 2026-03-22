import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import {
  createComment,
  deleteTicket,
  getCommentsByTicket,
  getHistoryByTicket,
  getTicketById,
  updateTicket,
  type Comment,
  type Ticket,
  type TicketHistory,
} from "../services/TicketServices";

export default function TicketDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const ticketId = Number(id);
  const { user } = useAuth();

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [history, setHistory] = useState<TicketHistory[]>([]);
  const [loading, setLoading] = useState(true);

  const [newComment, setNewComment] = useState("");
  const [savingComment, setSavingComment] = useState(false);

  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPriority, setEditPriority] = useState("medium");
  const [editStatus, setEditStatus] = useState("open");
  const [editAssigneeId, setEditAssigneeId] = useState("");
  const [savingTicket, setSavingTicket] = useState(false);
  const [deletingTicket, setDeletingTicket] = useState(false);

  useEffect(() => {
    if (!ticketId) return;
    loadData();
  }, [ticketId]);

  const loadData = async () => {
    setLoading(true);

    try {
      const ticketData = await getTicketById(ticketId);
      setTicket(ticketData);

      setEditTitle(ticketData.title);
      setEditDescription(ticketData.description);
      setEditPriority(ticketData.priority);
      setEditStatus(ticketData.status);
      setEditAssigneeId(
        ticketData.assignee_id !== null && ticketData.assignee_id !== undefined
          ? String(ticketData.assignee_id)
          : ""
      );
    } catch (error) {
      console.error("Erro ao carregar ticket:", error);
      setTicket(null);
      setLoading(false);
      return;
    }

    try {
      const commentsData = await getCommentsByTicket(ticketId);
      setComments(Array.isArray(commentsData) ? commentsData : []);
    } catch (error) {
      console.error("Erro ao carregar comentários:", error);
      setComments([]);
    }

    try {
      const historyData = await getHistoryByTicket(ticketId);
      setHistory(Array.isArray(historyData) ? historyData : []);
    } catch (error) {
      console.error("Erro ao carregar histórico:", error);
      setHistory([]);
    }

    setLoading(false);
  };

  const reloadCommentsAndHistory = async (id: number) => {
    try {
      const commentsData = await getCommentsByTicket(id);
      setComments(Array.isArray(commentsData) ? commentsData : []);
    } catch (error) {
      console.error("Erro ao recarregar comentários:", error);
      setComments([]);
    }

    try {
      const historyData = await getHistoryByTicket(id);
      setHistory(Array.isArray(historyData) ? historyData : []);
    } catch (error) {
      console.error("Erro ao recarregar histórico:", error);
      setHistory([]);
    }
  };

  const handleUpdateTicket = async () => {
    if (!ticket) return;

    try {
      setSavingTicket(true);

      const updated = await updateTicket(ticket.id, {
        title: editTitle,
        description: editDescription,
        priority: editPriority,
        status: editStatus,
        assignee_id: editAssigneeId ? Number(editAssigneeId) : null,
      });

      setTicket(updated);
      await reloadCommentsAndHistory(ticket.id);
      alert("Chamado atualizado com sucesso!");
    } catch (error) {
      console.error("Erro ao atualizar chamado:", error);
      alert("Erro ao atualizar chamado");
    } finally {
      setSavingTicket(false);
    }
  };

  const handleDeleteTicket = async () => {
    if (!ticket) return;

    const confirmed = window.confirm(
      "Tem certeza que deseja excluir este chamado?"
    );

    if (!confirmed) return;

    try {
      setDeletingTicket(true);
      await deleteTicket(ticket.id);
      alert("Chamado excluído com sucesso!");
      navigate("/tickets");
    } catch (error) {
      console.error("Erro ao excluir chamado:", error);
      alert("Erro ao excluir chamado");
    } finally {
      setDeletingTicket(false);
    }
  };

  const handleCreateComment = async () => {
    if (!ticket || !newComment.trim()) return;

    try {
      setSavingComment(true);
      await createComment(ticket.id, newComment);
      setNewComment("");
      await reloadCommentsAndHistory(ticket.id);
      alert("Comentário adicionado com sucesso!");
    } catch (error: any) {
      console.error("Erro ao adicionar comentário:", error);
      console.log("DETALHE 400 UPDATE RAW:", error?.response?.data);
        console.log(
          "DETALHE 400 UPDATE JSON:",
          JSON.stringify(error?.response?.data, null, 2)
        );
      alert("Erro ao adicionar comentário");
    } finally {
      setSavingComment(false);
    }
  };

  if (loading) {
    return (
      <p className="text-sm text-gray-500 dark:text-gray-300">
        Carregando detalhes do chamado...
      </p>
    );
  }

  if (!ticket) {
    return (
      <p className="text-sm text-gray-500 dark:text-gray-300">
        Chamado não encontrado.
      </p>
    );
  }

  const canOperateTicket = user?.role === "admin" || user?.role === "analista";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Detalhes do Chamado #{ticket.id}
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-300">
          Visualização completa do chamado
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow dark:bg-slate-800">
        <div className="space-y-3 text-sm">
          <p className="text-gray-900 dark:text-white">
            <span className="font-semibold">Título:</span> {ticket.title}
          </p>
          <p className="text-gray-900 dark:text-white">
            <span className="font-semibold">Descrição:</span> {ticket.description}
          </p>
          <p className="text-gray-900 dark:text-white">
            <span className="font-semibold">Status:</span> {ticket.status}
          </p>
          <p className="text-gray-900 dark:text-white">
            <span className="font-semibold">Prioridade:</span> {ticket.priority}
          </p>
          <p className="text-gray-900 dark:text-white">
            <span className="font-semibold">Solicitante:</span> {ticket.requester_id}
          </p>
          <p className="text-gray-900 dark:text-white">
            <span className="font-semibold">Responsável:</span>{" "}
            {ticket.assignee_id ?? "-"}
          </p>
          <p className="text-gray-900 dark:text-white">
            <span className="font-semibold">Categoria:</span>{" "}
            {ticket.category_id ?? "-"}
          </p>
          <p className="text-gray-900 dark:text-white">
            <span className="font-semibold">Equipe:</span> {ticket.team_id ?? "-"}
          </p>
        </div>
      </div>

      {canOperateTicket && (
        <div className="space-y-4 rounded-2xl bg-white p-6 shadow dark:bg-slate-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Editar Chamado
          </h2>

          <div>
            <label className="text-sm text-gray-700 dark:text-gray-200">
              Título
            </label>
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="mt-1 w-full rounded-lg border p-2 dark:bg-slate-700 dark:text-white"
            />
          </div>

          <div>
            <label className="text-sm text-gray-700 dark:text-gray-200">
              Descrição
            </label>
            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              className="mt-1 w-full rounded-lg border p-3 dark:bg-slate-700 dark:text-white"
            />
          </div>

          <div>
            <label className="text-sm text-gray-700 dark:text-gray-200">
              Prioridade
            </label>
            <select
              value={editPriority}
              onChange={(e) => setEditPriority(e.target.value)}
              className="mt-1 w-full rounded-lg border p-2 dark:bg-slate-700 dark:text-white"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-700 dark:text-gray-200">
              Status
            </label>
            <select
              value={editStatus}
              onChange={(e) => setEditStatus(e.target.value)}
              className="mt-1 w-full rounded-lg border p-2 dark:bg-slate-700 dark:text-white"
            >
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-700 dark:text-gray-200">
              Responsável (ID do analista)
            </label>
            <input
              type="number"
              value={editAssigneeId}
              onChange={(e) => setEditAssigneeId(e.target.value)}
              className="mt-1 w-full rounded-lg border p-2 dark:bg-slate-700 dark:text-white"
              placeholder="Ex: 2"
            />
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleUpdateTicket}
              disabled={savingTicket}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              {savingTicket ? "Salvando..." : "Salvar Alterações"}
            </button>

            <button
              onClick={handleDeleteTicket}
              disabled={deletingTicket}
              className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
            >
              {deletingTicket ? "Excluindo..." : "Excluir Chamado"}
            </button>
          </div>
        </div>
      )}

      {user?.role === "analista" && (
        <div className="space-y-4 rounded-2xl bg-white p-6 shadow dark:bg-slate-800">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Adicionar Comentário
          </h2>

          <div>
            <label className="text-sm text-gray-700 dark:text-gray-200">
              Comentário
            </label>

            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Digite um comentário..."
              className="mt-2 w-full rounded-lg border p-3 dark:bg-slate-700 dark:text-white"
            />
          </div>

          <button
            onClick={handleCreateComment}
            disabled={savingComment}
            className="rounded-lg bg-green-600 px-4 py-2 text-white hover:bg-green-700"
          >
            {savingComment ? "Enviando..." : "Adicionar Comentário"}
          </button>
        </div>
      )}

      <div className="rounded-2xl bg-white p-6 shadow dark:bg-slate-800">
        <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
          Comentários
        </h2>

        {comments.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Nenhum comentário encontrado.
          </p>
        ) : (
          <div className="space-y-3">
            {comments.map((comment) => (
              <div
                key={comment.id}
                className="rounded-lg border border-gray-200 p-4 dark:border-slate-700"
              >
                <p className="text-sm text-gray-900 dark:text-white">
                  {comment.content}
                </p>
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-300">
                  Usuário: {comment.user_id}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-2xl bg-white p-6 shadow dark:bg-slate-800">
        <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
          Histórico
        </h2>

        {history.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Nenhum histórico encontrado.
          </p>
        ) : (
          <div className="space-y-3">
            {history.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-gray-200 p-4 dark:border-slate-700"
              >
                <p className="text-sm text-gray-900 dark:text-white">
                  <span className="font-semibold">{item.field_changed}</span>:{" "}
                  {item.old_value ?? "-"} → {item.new_value ?? "-"}
                </p>
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-300">
                  Alterado por: {item.changed_by}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}