import { useState, useRef, useEffect } from "react";

function UserForm({ addUser, editingUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  // Uncontrolled Input
  const assignedWorkRef = useRef();

  useEffect(() => {
  if (editingUser) {
    setName(editingUser.name);
    setEmail(editingUser.email);
    setRole(editingUser.role);

    if (assignedWorkRef.current) {
      assignedWorkRef.current.value =
        editingUser.assignedWork;
    }
  } else {
    setName("");
    setEmail("");
    setRole("");

    if (assignedWorkRef.current) {
      assignedWorkRef.current.value = "";
    }
  }
}, [editingUser]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const userData = {
  name,
  email,
  role,
  assignedWork: assignedWorkRef.current.value,
};

addUser(userData);

    setName("");
    setEmail("");
    setRole("");
    assignedWorkRef.current.value = "";
  };

  return (
    <div className="form-card">
      <h2>Add New User</h2>

      <form onSubmit={handleSubmit}>
  <label>Name *</label>
  <input
    type="text"
    value={name}
    placeholder="Enter name"
    onChange={(e) => setName(e.target.value)}
    required
  />

  <label>Email *</label>
  <input
    type="email"
    value={email}
    placeholder="Enter email"
    onChange={(e) => setEmail(e.target.value)}
    required
  />

  <label>Role *</label>
  <select
  value={role}
  onChange={(e) => setRole(e.target.value)}
  required
>
  <option value="" disabled hidden>
    Select Role
  </option>

  <option value="Developer">Developer</option>
  <option value="Designer">Designer</option>
  <option value="Manager">Manager</option>
  <option value="Tester">Tester</option>
</select>

  <label>Assigned Work *</label>
  <input
    type="text"
    ref={assignedWorkRef}
    placeholder="Enter assigned work"
    required
  />

  <button type="submit">
    {editingUser ? "Update User" : "Add User"}
  </button>
      </form>
    </div>
  );
}

export default UserForm;