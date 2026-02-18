import { useState } from "react";
import type { User } from "../types";

const INITIAL_DATA: User[] = [
  { name: "Alice", email: "alice@mail.com", age: 25 },
  { name: "Bob", email: "bob@mail.com", age: 30 },
  { name: "Charlie", email: "charlie@mail.com", age: 22 },
  { name: "Dana", email: "dana@mail.com", age: 28 },
  { name: "Erlan", email: "erlan@mail.com", age: 19 },
];

export default function SearchApp() {
  const [users] = useState<User[]>(INITIAL_DATA);
  const [filteredUsers, setFilteredUsers] = useState<User[]>(INITIAL_DATA);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const term = event.target.value;
    setSearchTerm(term);

    setFilteredUsers(
      users.filter((u) =>
        u.name.toLowerCase().includes(term.toLowerCase())
      )
    );
  };

  const handleClear = () => {
    setSearchTerm("");
    setFilteredUsers(users);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>User Search</h2>

      <input
        value={searchTerm}
        onChange={handleSearch}
        placeholder="Search by name..."
      />
      <button onClick={handleClear} style={{ marginLeft: 8 }}>
        Clear
      </button>

      <div style={{ marginTop: 16 }}>
        {filteredUsers.length === 0 ? (
          <p>No results found</p>
        ) : (
          <ul>
            {filteredUsers.map((u) => (
              <li key={u.email}>
                {u.name} — {u.email} — Age: {u.age}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
