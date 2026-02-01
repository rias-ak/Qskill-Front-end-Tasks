import { Link } from "react-router-dom";
import users from "../data/users";

export default function Users() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Users</h1>
      <div className="grid md:grid-cols-2 gap-4">
        {users.map(user => (
          <Link
            key={user.id}
            to={`/users/${user.id}`}
            className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition border-2 border-transparent hover:border-blue-500"
          >
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                {user.name.charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold text-lg">{user.name}</h3>
                <p className="text-gray-600 text-sm">{user.role}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
