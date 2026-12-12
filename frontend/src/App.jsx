import { useEffect, useState } from 'react';
import { FileText, Scale, ShieldAlert } from 'lucide-react';

function App() {
  const [serverStatus, setServerStatus] = useState('checking');
  const [documentTypes, setDocumentTypes] = useState([]);
  const [problem, setProblem] = useState('');
  const [facts, setFacts] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Ask the backend what it is running and which documents it knows about.
  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then(() => setServerStatus('online'))
      .catch(() => setServerStatus('offline'));

    fetch('/api/document-types')
      .then((res) => res.json())
      .then((data) => setDocumentTypes(data))
      .catch(() => setDocumentTypes([]));
  }, []);

  // Count words the simple way: split on spaces and ignore empty pieces.
  const wordCount = problem.split(' ').filter((w) => w !== '').length;

  // Send the description to the backend, which asks the AI model for the facts.
  async function handleSubmit(event) {
    event.preventDefault();
    if (wordCount === 0) return;

    setLoading(true);
    setError('');
    setFacts(null);

    try {
      const res = await fetch('/api/extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: problem }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || 'Something went wrong.');
      }
      setFacts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <header className="top">
        <div className="brand">
          <Scale size={22} />
          <span>Lexi Help AI</span>
        </div>
        <span className={`status ${serverStatus}`}>Server: {serverStatus}</span>
      </header>

      <main>
        <h1>Describe your problem in plain English</h1>
        <p className="lead">
          Tell us what happened and we will help you draft a civil letter or agreement for England and Wales.
        </p>

        <form className="card" onSubmit={handleSubmit}>
          <label htmlFor="problem">What happened?</label>
          <textarea
            id="problem"
            rows={6}
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="e.g. My client has not paid invoice 1042 for £1,250, which was due on 1 March..."
          />
          <div className="form-row">
            <span className="hint">{wordCount} words</span>
            <button type="submit" className="btn" disabled={wordCount === 0 || loading}>
              {loading ? 'Checking...' : 'Next'}
            </button>
          </div>

          {error && <p className="error">{error}</p>}

          {facts && (
            <div className="result">
              <p>
                <strong>What I understood:</strong> {facts.summary}
              </p>
              <p>
                <strong>Document type:</strong> {facts.document_type}
              </p>
              <p>
                <strong>What you want:</strong> {facts.user_request}
              </p>
              {facts.missing_info.length > 0 && (
                <div>
                  <strong>Please tell us:</strong>
                  <ul>
                    {facts.missing_info.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </form>

        <section>
          <h2>Document types</h2>
          <ul className="types">
            {documentTypes.map((doc) => (
              <li key={doc.id}>
                <FileText size={18} />
                <span>{doc.label}</span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="notice">
        <ShieldAlert size={18} />
        <span>Lexi Help AI is not a law firm and does not give legal advice.</span>
      </footer>
    </div>
  );
}

export default App;
