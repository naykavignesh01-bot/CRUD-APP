import { useState, useEffect } from "react";
import "./App.css";
import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";

function App() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const addUser = (userData) => {
  if (editingUser) {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === editingUser.id
          ? {
              ...user,
              ...userData,
              id: editingUser.id,
            }
          : user
      )
    );

    setEditingUser(null);
  } else {
    setUsers((prev) => [
      ...prev,
      {
  ...userData,
  id:
    users.length > 0
      ? Math.max(...users.map((u) => u.id)) + 1
      : 1,
},
    ]);
  }
};
const editUser = (user) => {
  setEditingUser(user);
};

const deleteUser = (id) => {
  setUsers((prev) => prev.filter((user) => user.id !== id));
};

  useEffect(() => {
    const dummyUsers = [
      {
        id: 1,
        name: "Mayank",
        email: "mayank@gmail.com",
        role: "Developer",
        assignedWork: "Frontend Development",
      },
      {
        id: 2,
        name: "Het",
        email: "het@gamil.com",
        role: "Designer",
        assignedWork: "UI Design",
      },
      {
        id: 3,
        name: "Aksit",
        email: "akshit@gamil.com",
        role: "Manager",
        assignedWork: "Team Management",
      },
      {
        id: 4,
        name: "Meet",
        email: "meet@gmail.com",
        role: "Tester",
        assignedWork: "QA Testing",
      },
      {
        id: 5,
        name: "Harsh",
        email: "harsh@gmail.com",
        role: "Backend Developer",
        assignedWork: "API Development",
      },
    ];

    setUsers(dummyUsers);
  }, []);

  return (
    
    <div className="app">
  <h1>User Management</h1>
<p className="subtitle">
  Create, Read, Update and Delete users using React Hooks
</p>

  <div className="dashboard">
    <div className="left-panel">
      <UserForm
        addUser={addUser}
        editingUser={editingUser}
      />
    </div>

    <div className="right-panel">
      <UserTable
  users={users}
  deleteUser={deleteUser}
  editUser={editUser}
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
/>
    </div>
  </div>
  <footer className="footer">
  Built with me using React Hooks
</footer>
</div>



    
  );
}

export default App;