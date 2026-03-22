import { useEffect, useState } from "react";
import {
  getCriticalTickets,
  getTicketsByStatus,
  getTotalTickets,
} from "../services/metricServices";

type StatusMetric = {
  status: string;
  count: number;
};

export default function DashboardPage() {
  const [total, setTotal] = useState(0);
  const [critical, setCritical] = useState(0);
  const [byStatus, setByStatus] = useState<StatusMetric[]>([]);

  useEffect(() => {
    loadMetrics();
  }, []);

  const loadMetrics = async () => {
    try {
      const totalRes = await getTotalTickets();
      const criticalRes = await getCriticalTickets();
      const statusRes = await getTicketsByStatus();

      setTotal(totalRes.total_tickets ?? totalRes.total ?? 0);
      setCritical(criticalRes.critical_tickets ?? criticalRes.critical ?? 0);
      setByStatus(Array.isArray(statusRes) ? statusRes : []);
    } catch (error) {
      console.error("Erro ao carregar métricas:", error);
    }
  };

  const openCount =
    byStatus.find((item) => item.status.toLowerCase() === "open")?.count || 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-300">
          Visão geral operacional do sistema
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 shadow dark:bg-slate-800">
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Total de Chamados
          </p>
          <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {total}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow dark:bg-slate-800">
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Chamados Críticos
          </p>
          <p className="mt-2 text-3xl font-bold text-red-500">
            {critical}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow dark:bg-slate-800">
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Em Aberto
          </p>
          <p className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
            {openCount}
          </p>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow dark:bg-slate-800">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Chamados por Status
        </h2>

        <div className="mt-4 space-y-3">
          {byStatus.length > 0 ? (
            byStatus.map((item) => (
              <div
                key={item.status}
                className="flex justify-between border-b border-gray-200 pb-2 text-sm dark:border-slate-700"
              >
                <span className="capitalize text-gray-700 dark:text-gray-200">
                  {item.status}
                </span>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {item.count}
                </span>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500 dark:text-gray-300">
              Nenhuma métrica de status encontrada.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}