import { useNavigate, useParams } from "react-router-dom";
import users from "../data/users";   // ✅ FIXED

export default function UserDetailPage() {
  const navigate = useNavigate();
  const { userId } = useParams();

  const user = users[userId-1];

  if (!user) {
    return (
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold text-gray-300 mb-4">
          User Not Found
        </h1>

        <button
          onClick={() => navigate("/users")}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
        >
          Back to Users
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl">

      <button
        onClick={() => navigate("/users")}
        className="mb-6 px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition"
      >
        ← Back to Users
      </button>

      <div className="bg-white p-8 rounded-lg shadow">

        <div className="flex items-center space-x-4 mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">
            {user.name.charAt(0)}
          </div>

          <div>
            <h1 className="text-3xl font-bold">{user.name}</h1>
            <p className="text-gray-600">{user.role}</p>
          </div>
        </div>

        <div className="space-y-4">

          <div>
            <h3 className="font-semibold text-gray-700">Email</h3>
            <p className="text-gray-600">{user.email}</p>
          </div>

          <div>
            <h3 className="font-semibold text-gray-700">Bio</h3>
            <p className="text-gray-600">{user.bio}</p>
          </div>

        </div>
      </div>
    </div>
  );
}
