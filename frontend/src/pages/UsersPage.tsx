import { useEffect, useState } from "react";
import {
  createUser,
  deleteUser,
  getTeams,
  getUsers,
  updateUser,
  type Team,
  type User,
} from "../services/AdminServices";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("requester");
  const [teamId, setTeamId] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      const [usersData, teamsData] = await Promise.all([getUsers(), getTeams()]);
      setUsers(Array.isArray(usersData) ? usersData : []);
      setTeams(Array.isArray(teamsData) ? teamsData : []);
    } catch (error) {
      console.error("Erro ao carregar usuários/equipes:", error);
      setUsers([]);
      setTeams([]);
    } finally {
      setLoading(false);
    }
  };

  const loadUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Erro ao carregar usuários:", error);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
    setRole("requester");
    setTeamId("");
    setEditingId(null);
  };

  const getTeamNameById = (teamIdValue?: number | null) => {
    if (!teamIdValue) return "-";
    const team = teams.find((item) => item.id === teamIdValue);
    return team ? `${team.name} (ID: ${team.id})` : `ID: ${teamIdValue}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setSaving(true);

      if (editingId) {
        await updateUser(editingId, {
          name,
          email,
          role,
          team_id: teamId ? Number(teamId) : null,
          ...(password.trim() ? { password } : {}),
        });
      } else {
        await createUser({
          name,
          email,
          password,
          role,
          team_id: teamId ? Number(teamId) : null,
        });
      }

      resetForm();
      await loadUsers();
    } catch (error) {
      console.error("Erro ao salvar usuário:", error);
      alert("Erro ao salvar usuário");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (user: User) => {
    setEditingId(user.id);
    setName(user.name);
    setEmail(user.email);
    setPassword("");
    setRole(user.role);
    setTeamId(user.team_id ? String(user.team_id) : "");
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteUser(id);
      await loadUsers();
    } catch (error) {
      console.error("Erro ao excluir usuário:", error);
      alert("Erro ao excluir usuário");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Usuários
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-300">
          Gerenciamento de usuários
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl bg-white p-6 shadow dark:bg-slate-800"
      >
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          {editingId ? "Editar Usuário" : "Novo Usuário"}
        </h2>

        <div>
          <label className="text-sm text-gray-700 dark:text-gray-200">Nome</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="mt-1 w-full rounded-lg border p-2 dark:bg-slate-700 dark:text-white"
          />
        </div>

        <div>
          <label className="text-sm text-gray-700 dark:text-gray-200">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="mt-1 w-full rounded-lg border p-2 dark:bg-slate-700 dark:text-white"
          />
        </div>

        <div>
          <label className="text-sm text-gray-700 dark:text-gray-200">
            Senha {editingId && "(preencha só se quiser alterar)"}
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required={!editingId}
            className="mt-1 w-full rounded-lg border p-2 dark:bg-slate-700 dark:text-white"
          />
        </div>

        <div>
          <label className="text-sm text-gray-700 dark:text-gray-200">Perfil</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="mt-1 w-full rounded-lg border p-2 dark:bg-slate-700 dark:text-white"
          >
            <option value="admin">Admin</option>
            <option value="analyst">Analista</option>
            <option value="requester">Solicitante</option>
          </select>
        </div>

        <div>
          <label className="text-sm text-gray-700 dark:text-gray-200">Equipe</label>
          <select
            value={teamId}
            onChange={(e) => setTeamId(e.target.value)}
            className="mt-1 w-full rounded-lg border p-2 dark:bg-slate-700 dark:text-white"
          >
            <option value="">Sem equipe</option>
            {teams.map((team) => (
              <option key={team.id} value={team.id}>
                {team.name} (ID: {team.id})
              </option>
            ))}
          </select>
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            {saving
              ? "Salvando..."
              : editingId
              ? "Atualizar Usuário"
              : "Criar Usuário"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg bg-gray-500 px-4 py-2 text-white hover:bg-gray-600"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="rounded-2xl bg-white p-6 shadow dark:bg-slate-800">
        <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
          Lista de Usuários
        </h2>

        {loading ? (
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Carregando usuários...
          </p>
        ) : users.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Nenhum usuário encontrado.
          </p>
        ) : (
          <div className="space-y-3">
            {users.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-slate-700"
              >
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {user.name}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-300">
                    {user.email}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-300">
                    Perfil: {user.role}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-300">
                    Equipe: {getTeamNameById(user.team_id)}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(user)}
                    className="rounded-lg bg-yellow-500 px-3 py-2 text-sm text-white hover:bg-yellow-600"
                  >
                    Editar
                  </button>

                  <button
                    onClick={() => handleDelete(user.id)}
                    className="rounded-lg bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700"
                  >
                    Excluir
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}