import { useState, useCallback, useEffect } from 'react';

export default function RandomStringGenerator() {
  const [length, setLength] = useState(12);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [generatedString, setGeneratedString] = useState('');
  const [history, setHistory] = useState([]);
  const [copied, setCopied] = useState(false);

  const generateRandomString = useCallback(() => {
    let charset = '';
    
    if (includeUppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (includeLowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (includeNumbers) charset += '0123456789';
    if (includeSymbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (charset === '') {
      setGeneratedString('Please select at least one character type');
      return;
    }

    let result = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      result += charset[randomIndex];
    }
    
    setGeneratedString(result);
    setHistory(prev => [result, ...prev].slice(0, 5));
    setCopied(false);
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);

  useEffect(() => {
    // Generate initial string on component mount
    generateRandomString();
  }, []);

  const copyToClipboard = useCallback(() => {
    if (generatedString && !generatedString.includes('Please select')) {
      navigator.clipboard.writeText(generatedString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [generatedString]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-pink-500 p-8 flex items-center justify-center">
      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Random String Generator
        </h1>

        {/* Generated String Display */}
        <div className="mb-8">
          <div className="bg-gray-100 p-4 rounded-lg border-2 border-gray-300 mb-3">
            <p className="text-2xl font-mono text-center break-all text-gray-800">
              {generatedString || 'Click Generate to create a string'}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={generateRandomString}
              className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
            >
              Generate New
            </button>
            <button
              onClick={copyToClipboard}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        {/* Length Slider */}
        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">
            Length: {length}
          </label>
          <input
            type="range"
            min="4"
            max="64"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full h-2 bg-gray-300 rounded-lg cursor-pointer"
          />
        </div>

        {/* Options */}
        <div className="mb-8 space-y-3">
          <h3 className="text-lg font-semibold text-gray-700 mb-3">Include:</h3>
          
          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={includeUppercase}
              onChange={(e) => setIncludeUppercase(e.target.checked)}
              className="w-5 h-5 text-purple-600 rounded"
            />
            <span className="ml-3 text-gray-700">Uppercase Letters (A-Z)</span>
          </label>

          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={includeLowercase}
              onChange={(e) => setIncludeLowercase(e.target.checked)}
              className="w-5 h-5 text-purple-600 rounded"
            />
            <span className="ml-3 text-gray-700">Lowercase Letters (a-z)</span>
          </label>

          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => setIncludeNumbers(e.target.checked)}
              className="w-5 h-5 text-purple-600 rounded"
            />
            <span className="ml-3 text-gray-700">Numbers (0-9)</span>
          </label>

          <label className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => setIncludeSymbols(e.target.checked)}
              className="w-5 h-5 text-purple-600 rounded"
            />
            <span className="ml-3 text-gray-700">Symbols (!@#$%...)</span>
          </label>
        </div>

        {/* History */}
        {history.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-700 mb-3">Recent History:</h3>
            <div className="space-y-2">
              {history.map((str, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-3 rounded-lg font-mono text-sm text-gray-600 break-all border border-gray-200"
                >
                  {str}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}