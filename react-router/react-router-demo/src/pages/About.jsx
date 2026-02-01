export default function About() {
  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold mb-6">About This App</h1>
      <div className="bg-white p-6 rounded-lg shadow space-y-4">
        <p className="text-gray-700">
          This is a demonstration of a custom client-side router built from scratch, showcasing:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-700 ml-4">
          <li>Custom Router implementation using React Context</li>
          <li>Navigation with custom Link components</li>
          <li>Dynamic routing with URL parameters</li>
          <li>Browser History API integration</li>
          <li>Programmatic navigation with useNavigate hook</li>
          <li>404 Not Found page handling</li>
        </ul>
      </div>
    </div>
  );
}
