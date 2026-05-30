import { useState, useEffect } from "react";

function App() {

  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [aiReady, setAiReady] = useState(false);

  useEffect(() => {

    const checkReady = setInterval(() => {

      if (
        window.puter &&
        window.puter.ai &&
        typeof window.puter.ai.chat === 'function'
      ) {

        setAiReady(true);
        clearInterval(checkReady);

      }

    }, 300);

    return () => clearInterval(checkReady);

  }, []);

  const summarizertext = async () => {

    setLoading(true);
    setSummary('');
    setError('');

    try {

      const response = await window.puter.ai.chat(
        `Please summarize this:\n${text}`
      );

      console.log(response);

      const content = response.message?.content;

      // If content is array
      if (Array.isArray(content)) {

        const finalText = content
          .map(item => item.text || '')
          .join(' ');

        setSummary(finalText);

      }

      // If content is string
      else if (typeof content === 'string') {

        setSummary(content);

      }

      // Fallback
      else {

        setSummary('No summary returned.');

      }

    } catch (error) {

      console.error(error);

      setError(error.message || 'Something went wrong');

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-rose-950 via-slate-950 to-purple-900 flex flex-col items-center justify-center p-4 gap-6">

      <h1 className="text-5xl sm:text-7xl font-bold bg-gradient-to-r from-blue-500 via-rose-500 to-indigo-500 bg-clip-text text-transparent text-center">
        AI Text Summarizer
      </h1>

      {/* AI Status */}
      <div
        className={`px-4 py-2 rounded-full text-sm ${aiReady
            ? 'bg-green-500/20 text-green-300 border border-green-500/30'
            : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30'
          }`}
      >
        {aiReady ? 'AI Ready ✅' : 'Waiting for AI...'}
      </div>

      {/* Main Card */}
      <div className="w-full max-w-2xl bg-gradient-to-b from-gray-800/90 to-gray-700/90 backdrop-blur-md border border-gray-600 rounded-3xl p-6 shadow-2xl">

        {/* Textarea */}
        <textarea
          className="w-full h-40 p-4 bg-gray-700/80 border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition duration-300 resize-none"
          placeholder="Paste your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={!aiReady}
        />

        {/* Button */}
        <button
          onClick={summarizertext}
          disabled={!aiReady || loading || !text.trim()}
          className="mt-4 px-6 py-3 bg-gradient-to-r from-rose-500 to-purple-500 hover:opacity-80 text-white font-semibold rounded-2xl transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >

          {
            loading ? (

              <div className="flex items-center gap-2">

                <div className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full"></div>

                Summarizing...

              </div>

            ) : (

              'Summarize'

            )
          }

        </button>

        {/* Output */}
        <div className="mt-6 space-y-4 text-white">

          {/* Summary */}
          {
            summary && (
              <div className="p-4 bg-gray-700/60 border border-gray-500 rounded-xl whitespace-pre-wrap">
                {summary}
              </div>
            )
          }

          {/* Error */}
          {
            error && (
              <div className="p-4 bg-red-100 text-red-700 border border-red-300 rounded-xl">
                {error}
              </div>
            )
          }

        </div>

      </div>

    </div>

  );

}

export default App;