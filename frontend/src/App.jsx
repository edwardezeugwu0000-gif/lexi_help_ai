import { useEffect, useState } from 'react';
import { FileText, Scale, ShieldAlert } from 'lucide-react';

function App() {
  const [serverStatus, setServerStatus] = useState('checking');
  const [documentTypes, setDocumentTypes] = useState([]);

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

        <section className="card">
          <label htmlFor="problem">What happened?</label>
          <textarea
            id="problem"
            rows={6}
            placeholder="e.g. My client has not paid invoice 1042 for £1,250, which was due on 1 March..."
            disabled
          />
          <p className="hint">The drafting form is coming in the next stage.</p>
        </section>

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
