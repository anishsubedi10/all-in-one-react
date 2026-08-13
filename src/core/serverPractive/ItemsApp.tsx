import { useState, useEffect, FormEvent } from "react";
import { Trash2, Plus, RefreshCw, Package } from "lucide-react";

const BASE_URL = import.meta.env.VITE_API_ENDPOINT;



const API_URL = BASE_URL + "/api/items";

interface Item {
  id: number;
  name: string;
  price: number;
}

export default function ItemsApp() {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fetchItems = async (): Promise<void> => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error("Failed to fetch items");
      const data: Item[] = await res.json();
      setItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const addItem = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (!name.trim() || !price) return;

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, price: parseFloat(price) }),
      });
      if (!res.ok) throw new Error("Failed to add item");
      const created: Item = await res.json();
      setItems((prev) => [...prev, created]);
      setName("");
      setPrice("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not add item");
    }
  };

  const deleteItem = async (id: number): Promise<void> => {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete item");
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete item");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center px-4 py-10">
      <div className="w-full max-w-xl">
        <div className="flex items-center gap-2 mb-6">
          <Package className="w-6 h-6 text-slate-700" />
          <h1 className="text-2xl font-semibold text-slate-800">Items</h1>
          <button
            onClick={fetchItems}
            className="ml-auto p-2 rounded-lg hover:bg-slate-200 text-slate-500"
            title="Refresh"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>

        <form
          onSubmit={addItem}
          className="flex gap-2 mb-6 bg-white p-3 rounded-xl border border-slate-200"
        >
          <input
            type="text"
            placeholder="Item name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-400 text-sm"
          />
          <input
            type="number"
            step="0.01"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-28 px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-400 text-sm"
          />
          <button
            type="submit"
            className="flex items-center gap-1 px-4 py-2 rounded-lg bg-slate-800 text-white text-sm font-medium hover:bg-slate-700"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </form>

        {error && (
          <div className="mb-4 px-3 py-2 rounded-lg bg-red-50 text-red-600 text-sm border border-red-200">
            {error}
          </div>
        )}

        <div className="space-y-2">
          {items.length === 0 && !loading && (
            <p className="text-sm text-slate-400 text-center py-8">
              No items yet. Add one above.
            </p>
          )}

          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between bg-white px-4 py-3 rounded-xl border border-slate-200"
            >
              <div>
                <p className="text-slate-800 font-medium text-sm">{item.name}</p>
                <p className="text-slate-400 text-xs">${item.price?.toFixed(2)}</p>
              </div>
              <button
                onClick={() => deleteItem(item.id)}
                className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500"
                title="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}