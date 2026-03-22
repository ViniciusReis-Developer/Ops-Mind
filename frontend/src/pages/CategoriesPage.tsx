import { useEffect, useState } from "react";
import {
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
  type Category,
} from "../services/AdminServices";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Erro ao carregar categorias:", error);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setName("");
    setDescription("");
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setSaving(true);

      if (editingId) {
        await updateCategory(editingId, {
          name,
          description,
        });
      } else {
        await createCategory({
          name,
          description,
        });
      }

      resetForm();
      await loadCategories();
    } catch (error) {
      console.error("Erro ao salvar categoria:", error);
      alert("Erro ao salvar categoria");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (category: Category) => {
    setEditingId(category.id);
    setName(category.name);
    setDescription(category.description || "");
  };

  const handleDelete = async (id: number) => {
    try {
      await deleteCategory(id);
      await loadCategories();
    } catch (error) {
      console.error("Erro ao excluir categoria:", error);
      alert("Erro ao excluir categoria");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Categorias
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-300">
          Gerenciamento de categorias
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl bg-white p-6 shadow dark:bg-slate-800"
      >
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          {editingId ? "Editar Categoria" : "Nova Categoria"}
        </h2>

        <div>
          <label className="text-sm text-gray-700 dark:text-gray-200">
            Nome
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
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
            className="mt-1 w-full rounded-lg border p-2 dark:bg-slate-700 dark:text-white"
          />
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
              ? "Atualizar Categoria"
              : "Criar Categoria"}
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
          Lista de Categorias
        </h2>

        {loading ? (
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Carregando categorias...
          </p>
        ) : categories.length === 0 ? (
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Nenhuma categoria encontrada.
          </p>
        ) : (
          <div className="space-y-3">
            {categories.map((category) => (
              <div
                key={category.id}
                className="flex items-center justify-between rounded-lg border border-gray-200 p-4 dark:border-slate-700"
              >
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {category.name}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-300">
                    {category.description || "Sem descrição"}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(category)}
                    className="rounded-lg bg-yellow-500 px-3 py-2 text-sm text-white hover:bg-yellow-600"
                  >
                    Editar
                  </button>

                  <button
                    onClick={() => handleDelete(category.id)}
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

