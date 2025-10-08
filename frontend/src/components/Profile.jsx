import React, { useState, useEffect, useRef } from "react";
import { toast, ToastContainer } from "react-toastify";
import { User, Lock, CheckCircle, X } from "lucide-react";
import axios from "axios";
import 'react-toastify/dist/ReactToastify.css';

const Profile = ({ user, setCurrentUser }) => {
  const cardRef = useRef(null);
  const [name, setName] = useState(user?.name || "");
  const [password, setPassword] = useState("");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  // Click outside card behavior
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (cardRef.current && !cardRef.current.contains(e.target) && !editing) {
        setName(user?.name || "");
        setPassword("");
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [editing, user]);

  const handleSave = async () => {
    if (!name && !password) return;
    setSaving(true);
    try {
      const res = await axios.put(
        "http://localhost:4000/api/users/update-profile",
        { name, password },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setCurrentUser(res.data);
      toast.success("Profile updated successfully!");
      setEditing(false);
      setPassword("");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setName(user?.name || "");
    setPassword("");
    setEditing(false);
  };

  return (
    <div className="flex justify-center mt-12 px-4">
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar />
      <div
        ref={cardRef}
        className={`max-w-md w-full bg-white shadow-lg border border-purple-100 rounded-xl p-8 transition-all duration-300 ${
          editing ? "scale-100" : "scale-95"
        }`}
      >
        {/* Header with Cancel */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Profile</h2>
          <button
            onClick={handleCancel}
            className="text-gray-500 hover:text-red-500 font-bold"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Name Field */}
        <div className="mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-purple-500" />
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setEditing(true);
            }}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
          />
        </div>

        {/* Email Field (read-only) */}
        <div className="mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-gray-400" />
          <input
            type="email"
            value={user?.email || ""}
            readOnly
            className="w-full border border-gray-200 rounded-md px-3 py-2 bg-gray-100 cursor-not-allowed text-sm"
          />
        </div>

        {/* Password Field */}
        <div className="mb-6 flex items-center gap-2">
          <Lock className="w-5 h-5 text-purple-500" />
          <input
            type="password"
            placeholder="New Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setEditing(true);
            }}
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-2">
          <button
            onClick={handleCancel}
            className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100 text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-4 py-2 rounded-md bg-purple-600 text-white font-semibold hover:bg-purple-700 disabled:opacity-50 text-sm flex items-center gap-1"
          >
            {saving ? "Saving..." : <> <CheckCircle className="w-4 h-4"/> Save </>}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
