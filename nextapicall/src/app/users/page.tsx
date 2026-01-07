// app/users/page.tsx
import Link from "next/link";

type User = {
  id: number;
  name: string;
  email: string;
};

async function getUsers(): Promise<User[]> {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/users",
    { cache: "no-store" } // always fresh data
  );
  return res.json();
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div>
      <h1>Users</h1>

      {users.map(user => (
        <div key={user.id}>
          <p>{user.name}</p>
          <p>{user.email}</p>

          <Link href={`/users/${user.id}`}>
            <button>View</button>
          </Link>
        </div>
      ))}
    </div>
  );
}
