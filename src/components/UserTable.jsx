function UserTable({
  users,
  deleteUser,
  editUser,
  searchTerm,
  setSearchTerm,
}) {

  const filteredUsers = users.filter((user) =>
  user.name.toLowerCase().includes(searchTerm.toLowerCase())
);

  return (
    <div className="table-container">
      <div className="table-top">
        <h2>User List</h2>

        <div className="table-actions">
          <input
  type="text"
  placeholder="Search users..."
  className="search-box"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>

          <span className="user-count">
            Total Users: {users.length}
          </span>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Assigned Work</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.role}</td>
              <td>{user.assignedWork}</td>
              <td className="actions-cell">
                <button
                  className="edit-btn"
                  onClick={() => editUser(user)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() => deleteUser(user.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserTable;