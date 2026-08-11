import React, { useState } from "react";
import toast from "react-hot-toast";
import { FiTrash2, FiSearch, FiShield, FiUserCheck, FiUserX } from "react-icons/fi";
import { formatDate, getInitials, resolveAssetUrl } from "../../utils/helpers";
import adminApi from "../../api/adminApi";
import Pagination from "../common/Pagination";

const ManageUsersTable = ({ users, loading, pagination, onPageChange, onSearch, onUpdate }) => {
  const [search, setSearch] = useState("");

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    onSearch(search);
  };

  const handleRoleToggle = async (user) => {
    try {
      const newRole = user.role === "admin" ? "user" : "admin";
      await adminApi.updateUser(user._id, { role: newRole });
      toast.success(`${user.name} is now ${newRole === "admin" ? "an admin" : "a regular user"}`);
      onUpdate();
    } catch (err) {}
  };

  const handleBanToggle = async (user) => {
    try {
      await adminApi.updateUser(user._id, { isBanned: !user.isBanned });
      toast.success(user.isBanned ? `${user.name} unbanned` : `${user.name} banned`);
      onUpdate();
    } catch (err) {}
  };

  const handleDelete = async (user) => {
    if (!window.confirm(`Delete user "${user.name}"? This cannot be undone.`)) return;
    try {
      await adminApi.deleteUser(user._id);
      toast.success("User deleted");
      onUpdate();
    } catch (err) {}
  };

  return (
    <div className="glass-card p-5">
      <form onSubmit={handleSearchSubmit} className="relative mb-5">
        <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-vault-muted" size={16} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users by name or email..."
          className="input-field pl-10 text-sm py-2.5"
        />
      </form>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-vault-muted border-b border-vault-border">
              <th className="pb-3 font-normal">User</th>
              <th className="pb-3 font-normal">Role</th>
              <th className="pb-3 font-normal">Plan</th>
              <th className="pb-3 font-normal">Joined</th>
              <th className="pb-3 font-normal">Status</th>
              <th className="pb-3 font-normal text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={6} className="py-6 text-center text-vault-muted">Loading users...</td>
              </tr>
            )}
            {!loading && users.length === 0 && (
              <tr>
                <td colSpan={6} className="py-6 text-center text-vault-muted">No users found</td>
              </tr>
            )}
            {users.map((u) => (
              <tr key={u._id} className="border-b border-vault-border/50 last:border-0">
                <td className="py-3">
                  <div className="flex items-center gap-2.5">
                    {u.avatar ? (
                      <img src={resolveAssetUrl(u.avatar)} alt="" className="w-8 h-8 rounded-full object-cover" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-vault-primary to-vault-secondary flex items-center justify-center text-xs font-bold text-white">
                        {getInitials(u.name)}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-white truncate">{u.name}</p>
                      <p className="text-xs text-vault-muted truncate">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="py-3">
                  <span className={`badge text-[10px] capitalize ${u.role === "admin" ? "bg-vault-primary/20 text-vault-primary" : "bg-vault-surface text-vault-muted"}`}>
                    {u.role}
                  </span>
                </td>
                <td className="py-3 text-vault-muted capitalize">{u.plan}</td>
                <td className="py-3 text-vault-muted">{formatDate(u.createdAt)}</td>
                <td className="py-3">
                  <span className={`badge text-[10px] ${u.isBanned ? "bg-vault-danger/20 text-vault-danger" : "bg-vault-success/20 text-vault-success"}`}>
                    {u.isBanned ? "Banned" : "Active"}
                  </span>
                </td>
                <td className="py-3">
                  <div className="flex items-center justify-end gap-1.5">
                    <button
                      onClick={() => handleRoleToggle(u)}
                      title="Toggle admin role"
                      className="p-2 rounded-lg hover:bg-vault-surface text-vault-muted hover:text-vault-primary"
                    >
                      <FiShield size={14} />
                    </button>
                    <button
                      onClick={() => handleBanToggle(u)}
                      title={u.isBanned ? "Unban" : "Ban"}
                      className="p-2 rounded-lg hover:bg-vault-surface text-vault-muted hover:text-vault-warning"
                    >
                      {u.isBanned ? <FiUserCheck size={14} /> : <FiUserX size={14} />}
                    </button>
                    <button
                      onClick={() => handleDelete(u)}
                      title="Delete user"
                      className="p-2 rounded-lg hover:bg-vault-surface text-vault-muted hover:text-vault-danger"
                    >
                      <FiTrash2 size={14} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination page={pagination.page} pages={pagination.pages} onPageChange={onPageChange} />
    </div>
  );
};

export default ManageUsersTable;
