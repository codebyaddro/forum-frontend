/* eslint-disable prettier/prettier */
import { useState } from "react";

export default function Post() {
  // Mock data for demo purposes
  const [posts, setPosts] = useState([
    { id: 1, title: "React Basics", tag: "frontend", category: { name: "Web Dev" }, sub_category: { name: "React" }, details: "Learn React fundamentals", status: "active" },
  ]);
  const [categories] = useState([
    { id: 1, name: "Web Dev" },
    { id: 2, name: "Design" },
  ]);
  const [subCategories] = useState([
    { id: 1, name: "React" },
    { id: 2, name: "UI/UX" },
  ]);

  // State for form
  const [data, setData] = useState({
    id: null,
    title: "",
    category_id: "",
    sub_category_id: "",
    details: "",
    tag: "",
    status: "active",
    student_id: "admin",
    file: null,
    post_img: null,
  });

  const [editingId, setEditingId] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [processing, setProcessing] = useState(false);

  const handleChange = (key, value) => setData({ ...data, [key]: value });

  const handleCreate = (e) => {
    e.preventDefault();
    setProcessing(true);

    setTimeout(() => {
      const newPost = {
        ...data,
        id: Date.now(),
        category: categories.find((c) => c.id === parseInt(data.category_id)) || {},
        sub_category: subCategories.find((s) => s.id === parseInt(data.sub_category_id)) || {},
      };

      setPosts([...posts, newPost]);
      resetForm();
      setShowCreateForm(false);
      setProcessing(false);
    }, 500);
  };

  const handleEdit = (post) => {
    setData({ ...data, id: post.id, status: post.status });
    setEditingId(post.id);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setPosts((prev) =>
      prev.map((p) =>
        p.id === data.id ? { ...p, status: data.status } : p
      )
    );
    resetForm();
    setEditingId(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      setPosts(posts.filter((p) => p.id !== id));
    }
  };

  const resetForm = () => {
    setData({
      id: null,
      title: "",
      category_id: "",
      sub_category_id: "",
      details: "",
      tag: "",
      status: "active",
      student_id: "admin",
      file: null,
      post_img: null,
    });
  };

  return (
    <div className="flex flex-col gap-4 rounded-xl p-4 overflow-x-auto">
      <div className="relative flex-1 overflow-hidden rounded-xl border border-gray-300 dark:border-gray-700 p-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Posts Management</h1>
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {showCreateForm ? "Cancel" : "Add New Post"}
          </button>
        </div>

        {showCreateForm && (
          <form onSubmit={handleCreate} className="mb-6 space-y-4 bg-gray-50 dark:bg-gray-800 p-4 rounded shadow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                value={data.title}
                onChange={(e) => handleChange("title", e.target.value)}
                placeholder="Title"
                className="border p-2 rounded dark:bg-gray-700 dark:text-white"
                required
              />
              <input
                type="text"
                value={data.tag}
                onChange={(e) => handleChange("tag", e.target.value)}
                placeholder="Tag"
                className="border p-2 rounded dark:bg-gray-700 dark:text-white"
              />
              <select
                value={data.category_id}
                onChange={(e) => handleChange("category_id", e.target.value)}
                className="border p-2 rounded dark:bg-gray-700 dark:text-white"
                required
              >
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
              <select
                value={data.sub_category_id}
                onChange={(e) => handleChange("sub_category_id", e.target.value)}
                className="border p-2 rounded dark:bg-gray-700 dark:text-white"
              >
                <option value="">Select Subcategory</option>
                {subCategories.map((sub) => (
                  <option key={sub.id} value={sub.id}>{sub.name}</option>
                ))}
              </select>
            </div>

            <textarea
              value={data.details}
              onChange={(e) => handleChange("details", e.target.value)}
              placeholder="Details"
              className="w-full border p-2 rounded dark:bg-gray-700 dark:text-white"
              rows={4}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="file"
                onChange={(e) => handleChange("file", e.target.files?.[0] ?? null)}
                className="border p-2 rounded bg-white dark:bg-gray-700 dark:text-white"
              />
              <input
                type="file"
                onChange={(e) => handleChange("post_img", e.target.files?.[0] ?? null)}
                className="border p-2 rounded bg-white dark:bg-gray-700 dark:text-white"
              />
            </div>

            <button
              type="submit"
              disabled={processing}
              className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            >
              {processing ? "Saving..." : "Create Post"}
            </button>
          </form>
        )}

        {posts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border rounded dark:bg-gray-800">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-700">
                  <th className="px-4 py-2 text-left">#</th>
                  <th className="px-4 py-2 text-left">Title</th>
                  <th className="px-4 py-2 text-left">Category</th>
                  <th className="px-4 py-2 text-left">Subcategory</th>
                  <th className="px-4 py-2 text-left">Tag</th>
                  <th className="px-4 py-2 text-left">Details</th>
                  <th className="px-4 py-2 text-left">Status</th>
                  <th className="px-4 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {posts.map((post, index) => (
                  <tr key={post.id} className="border-t dark:border-gray-700">
                    <td className="px-4 py-2">{index + 1}</td>
                    <td className="px-4 py-2">{post.title}</td>
                    <td className="px-4 py-2">{post.category?.name || "-"}</td>
                    <td className="px-4 py-2">{post.sub_category?.name || "-"}</td>
                    <td className="px-4 py-2">{post.tag}</td>
                    <td className="px-4 py-2 max-w-xs truncate">{post.details}</td>
                    <td className="px-4 py-2">
                      {editingId === post.id ? (
                        <form onSubmit={handleSave} className="flex items-center space-x-2">
                          <select
                            value={data.status}
                            onChange={(e) => handleChange("status", e.target.value)}
                            className="border p-1 rounded dark:bg-gray-800 dark:text-white"
                          >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            <option value="pending">Pending</option>
                          </select>
                          <button type="submit" className="bg-green-600 text-white px-2 py-1 rounded text-sm hover:bg-green-700">Save</button>
                          <button type="button" onClick={resetForm} className="bg-gray-500 text-white px-2 py-1 rounded text-sm hover:bg-gray-600">Cancel</button>
                        </form>
                      ) : (
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            post.status === "active"
                              ? "bg-green-100 text-green-800"
                              : post.status === "inactive"
                              ? "bg-red-100 text-red-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {post.status}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2 space-x-2">
                      {editingId !== post.id && (
                        <button
                          onClick={() => handleEdit(post)}
                          className="bg-yellow-400 text-white px-2 py-1 rounded text-sm hover:bg-yellow-500"
                        >
                          Edit Status
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="bg-red-600 text-white px-2 py-1 rounded text-sm hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 text-gray-500">No posts found.</div>
        )}
      </div>
    </div>
  );
}
