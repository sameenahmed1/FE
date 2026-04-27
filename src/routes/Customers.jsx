import React, { useState } from "react";
import { useGetUsersQuery, useAddUserMutation } from "../services/usersApi";

export default function Customers() {
  const { data: users = [], isLoading, error } = useGetUsersQuery("customer");
  const [addUser, { isLoading: isAdding }] = useAddUserMutation();
  const [name, setName] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    await addUser({ name, role: "customer" });
    setName("");
  };

  return (
    <div>
      <h2>Customers</h2>
      <form onSubmit={handleAdd} style={{ marginBottom: 16 }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add customer name"
        />
        <button type="submit" disabled={isAdding || !name.trim()}>
          Add
        </button>
      </form>
      {isLoading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>Error loading customers</p>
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
