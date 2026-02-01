import { Link } from "react-router-dom";
import { FileText, User, Settings } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-lg">
        <h1 className="text-4xl font-bold mb-4">Welcome to Custom Router Demo</h1>
        <p className="text-lg opacity-90">
          This application demonstrates custom client-side routing built from scratch
        </p>
      </div>
      
      <div className="flex flex-col gap-4">
        <Link to="/about" className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition border-2 border-transparent hover:border-blue-500">
          <FileText className="w-8 h-8 text-blue-500 mb-3" />
          <h3 className="text-xl font-semibold mb-2">About</h3>
          <p className="text-gray-600">Learn more about this application</p>
        </Link>
        
        <Link to="/users" className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition border-2 border-transparent hover:border-blue-500">
          <User className="w-8 h-8 text-green-500 mb-3" />
          <h3 className="text-xl font-semibold mb-2">Users</h3>
          <p className="text-gray-600">Browse user profiles</p>
        </Link>
        
        <Link to="/settings" className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition border-2 border-transparent hover:border-blue-500">
          <Settings className="w-8 h-8 text-purple-500 mb-3" />
          <h3 className="text-xl font-semibold mb-2">Settings</h3>
          <p className="text-gray-600">Configure your preferences</p>
        </Link>
      </div>
    </div>
  );
}
