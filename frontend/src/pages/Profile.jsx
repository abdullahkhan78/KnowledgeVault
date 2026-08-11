import React, { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiUser, FiMail, FiCamera, FiLock, FiTrash2, FiSave } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import userApi from "../api/userApi";
import { resolveAssetUrl, getInitials } from "../utils/helpers";

const Profile = () => {
  const { user, updateUserLocal, logout } = useAuth();

  const [form, setForm] = useState({ name: user?.name || "", email: user?.email || "", bio: user?.bio || "" });
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(resolveAssetUrl(user?.avatar));
  const [savingProfile, setSavingProfile] = useState(false);

  const [passwordForm, setPasswordForm] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [changingPassword, setChangingPassword] = useState(false);

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("bio", form.bio);
      if (avatarFile) formData.append("avatar", avatarFile);

      const { data } = await userApi.updateProfile(formData);
      updateUserLocal(data.user);
      toast.success(data.message);
    } catch (err) {
      // handled globally
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }
    setChangingPassword(true);
    try {
      const { data } = await userApi.changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      toast.success(data.message);
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      // handled globally
    } finally {
      setChangingPassword(false);
    }
  };

  const handleDeleteAccount = async () => {
    setDeleting(true);
    try {
      await userApi.deleteAccount();
      toast.success("Account deleted");
      await logout();
    } catch (err) {
      setDeleting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white">Profile Settings</h1>
        <p className="text-vault-muted mt-1">Manage your account information and preferences</p>
      </div>

      {/* Profile Info */}
      <motion.form
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleProfileSubmit}
        className="glass-card p-6 space-y-5"
      >
        <h2 className="text-lg font-semibold text-white font-mono flex items-center gap-2">
          <FiUser /> Personal Information
        </h2>

        <div className="flex items-center gap-5">
          <div className="relative">
            {avatarPreview ? (
              <img src={avatarPreview} alt="Avatar" className="w-20 h-20 rounded-full object-cover border-2 border-vault-primary" />
            ) : (
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-vault-primary to-vault-secondary flex items-center justify-center text-xl font-bold text-white">
                {getInitials(user?.name)}
              </div>
            )}
            <label className="absolute -bottom-1 -right-1 p-2 rounded-full bg-vault-primary text-white cursor-pointer hover:bg-vault-secondary transition-colors">
              <FiCamera size={14} />
              <input type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" />
            </label>
          </div>
          <div>
            <p className="text-white font-medium">{user?.name}</p>
            <p className="text-vault-muted text-sm">{user?.plan === "premium" ? "⭐ Premium Member" : "Free Member"}</p>
          </div>
        </div>

        <div>
          <label className="label">Full Name</label>
          <input
            type="text"
            className="input-field"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        <div>
          <label className="label">Email Address</label>
          <div className="relative">
            <FiMail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-vault-muted" size={16} />
            <input
              type="email"
              className="input-field pl-10"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="label">Bio</label>
          <textarea
            rows={3}
            maxLength={300}
            className="input-field resize-none"
            placeholder="Tell us a bit about yourself..."
            value={form.bio}
            onChange={(e) => setForm({ ...form, bio: e.target.value })}
          />
        </div>

        <button type="submit" disabled={savingProfile} className="btn-primary flex items-center gap-2">
          <FiSave size={16} /> {savingProfile ? "Saving..." : "Save Changes"}
        </button>
      </motion.form>

      {/* Change Password */}
      <motion.form
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        onSubmit={handlePasswordSubmit}
        className="glass-card p-6 space-y-5"
      >
        <h2 className="text-lg font-semibold text-white font-mono flex items-center gap-2">
          <FiLock /> Change Password
        </h2>

        <div>
          <label className="label">Current Password</label>
          <input
            type="password"
            className="input-field"
            value={passwordForm.currentPassword}
            onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
            required
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label">New Password</label>
            <input
              type="password"
              className="input-field"
              value={passwordForm.newPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
              required
              minLength={6}
            />
          </div>
          <div>
            <label className="label">Confirm New Password</label>
            <input
              type="password"
              className="input-field"
              value={passwordForm.confirmPassword}
              onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
              required
            />
          </div>
        </div>

        <button type="submit" disabled={changingPassword} className="btn-primary">
          {changingPassword ? "Updating..." : "Update Password"}
        </button>
      </motion.form>

      {/* Danger Zone */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6 border-vault-danger/30"
      >
        <h2 className="text-lg font-semibold text-vault-danger font-mono flex items-center gap-2 mb-3">
          <FiTrash2 /> Danger Zone
        </h2>
        <p className="text-vault-muted text-sm mb-4">
          Deleting your account is permanent and cannot be undone. All your data will be lost.
        </p>

        {!confirmDelete ? (
          <button onClick={() => setConfirmDelete(true)} className="btn-danger">
            Delete My Account
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm text-white">Are you absolutely sure?</p>
            <button onClick={handleDeleteAccount} disabled={deleting} className="btn-danger">
              {deleting ? "Deleting..." : "Yes, Delete Forever"}
            </button>
            <button onClick={() => setConfirmDelete(false)} className="btn-secondary">
              Cancel
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Profile;
