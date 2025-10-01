import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { BASE_URL} from "../../main";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  

  // ✅ Fetch all users
  async function fetchUsers() {
    try {
      const { data } = await axios.get(`${BASE_URL}/admin/users`, {
        withCredentials:true,
      });
      setUsers(data.users);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch users");
    }
  }

  // ✅ Update role (toggle user <-> instructor)
  async function updateRole(id) {
    if (window.confirm("Are you sure you want to update this user’s role?")) {
      try {
        const { data } = await axios.put(
          `${BASE_URL}/admin/user/${id}`,
          {},
          { withCredentials:true }
        );
        toast.success(data.message);
        fetchUsers();
      } catch (error) {
        toast.error(error.response?.data?.message || "Error updating role");
      }
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Manage Users</h1>

      <div className="overflow-x-auto">
        <table className="table-auto w-full border-collapse border border-gray-300 dark:border-gray-700">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              <th className="border px-4 py-2">#</th>
              <th className="border px-4 py-2">Name</th>
              <th className="border px-4 py-2">Email</th>
              <th className="border px-4 py-2">Role</th>
              <th className="border px-4 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u._id} className="text-center">
                <td className="border px-4 py-2">{i + 1}</td>
                <td className="border px-4 py-2">{u.name}</td>
                <td className="border px-4 py-2">{u.email}</td>
                <td className="border px-4 py-2 capitalize">{u.role}</td>
                <td className="border px-4 py-2">
                  <button
                    onClick={() => updateRole(u._id)}
                    className="px-3 py-1 rounded bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    {u.role === "user" ? "Make Instructor" : "Make User"}
                  </button>
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td colSpan="5" className="p-4 text-gray-500 text-center">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsers;
