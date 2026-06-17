import { useEffect, useState } from "react";
import { getUsers } from "../services/userService";

const UsersTable = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);

  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const data = await getUsers();

      setUsers(data);
      setFilteredUsers(data);
    } catch (err) {
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let result = [...users];

    if (search) {
      result = result.filter(
        (user) =>
          user.name
            .toLowerCase()
            .includes(search.toLowerCase()) ||
          user.email
            .toLowerCase()
            .includes(search.toLowerCase())
      );
    }

    if (city) {
      result = result.filter(
        (user) => user.address.city === city
      );
    }

    if (sortOrder === "asc") {
      result.sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    }

    if (sortOrder === "desc") {
      result.sort((a, b) =>
        b.name.localeCompare(a.name)
      );
    }

    setFilteredUsers(result);
  }, [search, city, sortOrder, users]);

  const cities = [
    ...new Set(
      users.map((user) => user.address.city)
    ),
  ];

  if (loading) {
    return (
      <div className="users-card">
        <h2>Users Data</h2>
        <p>Loading users...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="users-card">
        <h2>Users Data</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="users-card">
      <div className="users-header">
        <h2>Users Data</h2>

        <div className="users-controls">
          <input
            type="text"
            placeholder="Search name or email"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <select
            value={city}
            onChange={(e) =>
              setCity(e.target.value)
            }
          >
            <option value="">
              All Cities
            </option>

            {cities.map((city) => (
              <option
                key={city}
                value={city}
              >
                {city}
              </option>
            ))}
          </select>

          <select
            value={sortOrder}
            onChange={(e) =>
              setSortOrder(e.target.value)
            }
          >
            <option value="">
              Sort Name
            </option>
            <option value="asc">
              A - Z
            </option>
            <option value="desc">
              Z - A
            </option>
          </select>
        </div>
      </div>

      <table className="users-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Company</th>
            <th>City</th>
          </tr>
        </thead>

        <tbody>
          {filteredUsers.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>

              <td>{user.email}</td>

              <td>{user.company.name}</td>

              <td>{user.address.city}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UsersTable;