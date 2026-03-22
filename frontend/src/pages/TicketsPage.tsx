import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTickets, type Ticket } from "../services/TicketServices";

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadTickets();
  }, []);

  const loadTickets = async () => {
    try {
      const data = await getTickets();
      setTickets(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Erro ao carregar chamados:", error);
      setTickets([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Chamados
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-300">
          Listagem de chamados
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow dark:bg-slate-800">
        {loading ? (
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Carregando chamados...
          </p>
        ) : tickets.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Nenhum chamado encontrado.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-slate-700">
                  <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-200">
                    ID
                  </th>
                  <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-200">
                    Título
                  </th>
                  <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-200">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-200">
                    Prioridade
                  </th>
                  <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-200">
                    Solicitante
                  </th>
                  <th className="px-4 py-3 text-left text-gray-700 dark:text-gray-200">
                    Responsável
                  </th>
                </tr>
              </thead>

              <tbody>
                {tickets.map((ticket) => (
                  <tr
                    key={ticket.id}
                    className="border-b border-gray-100 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/40"
                  >
                    <td className="px-4 py-3 text-gray-900 dark:text-white">
                      {ticket.id}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => navigate(`/tickets/${ticket.id}`)}
                        className="font-medium text-blue-600 hover:underline dark:text-blue-400"
                      >
                        {ticket.title}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-200">
                      {ticket.status}
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-200">
                      {ticket.priority}
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-200">
                      {ticket.requester_id}
                    </td>
                    <td className="px-4 py-3 text-gray-700 dark:text-gray-200">
                      {ticket.assignee_id ?? "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}