import { useState } from "react";
import "../css/Admin.css";

export type UserRole = "user" | "admin";

export interface AdminUser {
  id: string;
  username: string;
  role: UserRole;
}

const DUMMY_USERS: AdminUser[] = [
  { id: "1", username: "alex_traveler", role: "admin" },
  { id: "2", username: "jordan_explorer", role: "user" },
  { id: "3", username: "sam_wanderer", role: "user" },
  { id: "4", username: "riley_adventures", role: "admin" },
  { id: "5", username: "casey_globetrotter", role: "user" },
  { id: "6", username: "morgan_journeys", role: "user" },
];

function Admin() {
  const [users, setUsers] = useState<AdminUser[]>(DUMMY_USERS);

  const handleDelete = (id: string) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const handleMakeAdmin = (id: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, role: "admin" as UserRole } : u))
    );
  };

  return (
    <div className="admin">
      <div className="admin-content">
        <h2 className="admin-title">Admin – User Management</h2>
        <p className="admin-subtitle">Manage users and roles (dummy data)</p>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Username</th>
                <th>User Role</th>
                <th>Delete User</th>
                <th>Make Admin</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="admin-cell-username">{user.username}</td>
                  <td>
                    <span
                      className={`admin-role-badge admin-role-${user.role}`}
                      aria-label={`Role: ${user.role}`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="admin-btn admin-btn-delete"
                      onClick={() => handleDelete(user.id)}
                      aria-label={`Delete user ${user.username}`}
                    >
                      Delete
                    </button>
                  </td>
                  <td>
                    {user.role === "user" ? (
                      <button
                        type="button"
                        className="admin-btn admin-btn-make-admin"
                        onClick={() => handleMakeAdmin(user.id)}
                        aria-label={`Make ${user.username} admin`}
                      >
                        Make Admin
                      </button>
                    ) : (
                      <span className="admin-already-admin">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {users.length === 0 && (
          <p className="admin-empty">No users to display.</p>
        )}
      </div>
    </div>
  );
}

export default Admin;
