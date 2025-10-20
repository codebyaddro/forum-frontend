/* eslint-disable prettier/prettier */
import React, { useState } from "react";

const UserPanel = ({ users = [] }) => {
  const [editingId, setEditingId] = useState(null);
  const [data, setData] = useState({ id: null, status: "" });
  const [processing, setProcessing] = useState(false);

  const handleEdit = (user) => {
    setData({ id: user.id, status: user.status });
    setEditingId(user.id);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setProcessing(true);

    // Simulate API update
    setTimeout(() => {
      console.log(`Update user ${data.id} status to ${data.status}`);
      setProcessing(false);
      setEditingId(null);
    }, 500);
  };

  const handleCancel = () => {
    setData({ id: null, status: "" });
    setEditingId(null);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Users Management</h1>

      {users.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border rounded">
            <thead>
              <tr className="bg-gray-100">
                <th className="text-left px-4 py-2">#</th>
                <th className="text-left px-4 py-2">Name</th>
                <th className="text-left px-4 py-2">Email</th>
                <th className="text-left px-4 py-2">Category</th>
                <th className="text-left px-4 py-2">Subcategory</th>
                <th className="text-left px-4 py-2">Institute Type</th>
                <th className="text-left px-4 py-2">Status</th>
                <th className="text-left px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={user.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-2">{index + 1}</td>
                  <td className="px-4 py-2 flex items-center">
                    {user.avatar && (
                      <img
                        src={user.avatar}
                        alt={`${user.first_name} ${user.last_name}`}
                        className="w-8 h-8 rounded-full mr-2"
                      />
                    )}
                    {user.first_name} {user.last_name}
                  </td>
                  <td className="px-4 py-2">{user.email}</td>
                  <td className="px-4 py-2">{user.category?.name || "-"}</td>
                  <td className="px-4 py-2">{user.subcategory?.name || "-"}</td>
                  <td className="px-4 py-2">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                      {user.institute_type || "-"}
                    </span>
                  </td>
                  <td className="px-4 py-2">
                    {editingId === user.id ? (
                      <form onSubmit={handleSave} className="flex items-center space-x-2">
                        <select
                          value={data.status}
                          onChange={(e) => setData({ ...data, status: e.target.value })}
                          className="border p-1 rounded"
                        >
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                          <option value="pending">Pending</option>
                        </select>
                        <button
                          type="submit"
                          disabled={processing}
                          className="text-sm bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={handleCancel}
                          className="text-sm bg-gray-500 text-white px-2 py-1 rounded hover:bg-gray-600"
                        >
                          Cancel
                        </button>
                      </form>
                    ) : (
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          user.status === "active"
                            ? "bg-green-100 text-green-800"
                            : user.status === "inactive"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {user.status || "-"}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2 space-x-2">
                    {editingId !== user.id && (
                      <button
                        onClick={() => handleEdit(user)}
                        className="text-sm bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
                      >
                        Edit Status
                      </button>
                    )}
                    <button
                      onClick={() => {
                        if (confirm("Are you sure you want to delete this user?")) {
                          console.log(`Delete user ${user.id}`);
                        }
                      }}
                      className="text-sm bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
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
        <div className="text-center py-12 text-gray-500">No users found.</div>
      )}
    </div>
  );
};

export default UserPanel;
