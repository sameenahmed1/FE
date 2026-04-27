import React, { useState } from "react";
import { useGetUsersQuery, useAddUserMutation } from "../services/usersApi";

export default function Vendors() {
  const { data: users = [], isLoading, error } = useGetUsersQuery("vendor");
  const [addUser, { isLoading: isAdding }] = useAddUserMutation();
  const [name, setName] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    await addUser({ name, role: "vendor" });
    setName("");
  };

  return (
    <div>
      <h2>Vendors</h2>
      <form onSubmit={handleAdd} style={{ marginBottom: 16 }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add vendor name"
        />
        <button type="submit" disabled={isAdding || !name.trim()}>
          Add
        </button>
      </form>
      {isLoading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>Error loading vendors</p>
      ) : (
        <ul>
          {users.map((u) => (
            <li key={u.id}>{u.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
