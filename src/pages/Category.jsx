/* eslint-disable prettier/prettier */
import { useState } from "react";

export default function Category() {
  const [categories, setCategories] = useState([
    { id: 1, name: "Web Design" },
    { id: 2, name: "Development" },
  ]);

  const [data, setData] = useState({ name: "", id: null });
  const [editing, setEditing] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!data.name.trim()) {
      setErrors({ name: "Category name is required." });
      return;
    }

    setErrors({});

    if (editing && data.id) {
      // Update category
      setCategories((prev) =>
        prev.map((cat) =>
          cat.id === data.id ? { ...cat, name: data.name } : cat
        )
      );
      setEditing(false);
    } else {
      // Add new category
      setCategories((prev) => [
        ...prev,
        { id: Date.now(), name: data.name },
      ]);
    }

    setData({ name: "", id: null });
  };

  const handleEdit = (category) => {
    setData({ name: category.name, id: category.id });
    setEditing(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      setCategories((prev) => prev.filter((cat) => cat.id !== id));
    }
  };

  return (
    <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4 overflow-x-auto">
      <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-gray-300 p-4">
        
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          <div>
            <label htmlFor="name" className="block font-semibold mb-1">
              Category Name
            </label>
            <input
              id="name"
              type="text"
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              className="w-full rounded-sm border border-gray-300 p-2"
              required
              placeholder="Enter category name"
            />
            {errors.name && (
              <div className="text-red-500 text-sm mt-1">{errors.name}</div>
            )}
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            {editing ? "Update Category" : "Add Category"}
          </button>
          {editing && (
            <button
              type="button"
              onClick={() => {
                setData({ name: "", id: null });
                setEditing(false);
              }}
              className="ml-2 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
            >
              Cancel
            </button>
          )}
        </form>

        {/* Category List */}
        <div>
          <h2 className="text-lg font-semibold mb-2">Category List</h2>
          <table className="min-w-full bg-white border rounded">
            <thead>
              <tr className="bg-gray-100">
                <th className="text-left px-4 py-2">#</th>
                <th className="text-left px-4 py-2">Name</th>
                <th className="text-left px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.length > 0 ? (
                categories.map((cat, index) => (
                  <tr key={cat.id} className="border-t">
                    <td className="px-4 py-2">{index + 1}</td>
                    <td className="px-4 py-2">{cat.name}</td>
                    <td className="px-4 py-2 space-x-2">
                      <button
                        onClick={() => handleEdit(cat)}
                        className="text-sm bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(cat.id)}
                        className="text-sm bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="text-center py-4">
                    No categories found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
