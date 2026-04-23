import { useState } from 'react';
import './App.css';
import ResultSection from './components/ResultSection';

const initialResult = {
  summary: '',
  mainPurpose: '',
  importantFunctionsLogic: '',
  beginnerFriendlyExplanation: ''
};

function App() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('');
  const [result, setResult] = useState(initialResult);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!code.trim()) {
      setError('Please paste some code before submitting.');
      return;
    }

    setLoading(true);
    setError('');
    setResult(initialResult);

    try {
      const response = await fetch('http://localhost:5000/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          code,
          language
        })
      });

      if (!response.ok) {
        throw new Error('The server could not process your request.');
      }

      const data = await response.json();
      setResult(data);
    } catch (requestError) {
      setError(requestError.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <main className="app-card">
        <header className="hero">
          <p className="eyebrow">COMP-308 Lab #4</p>
          <h1>Code Summarizer Wrapper</h1>
          <p className="hero-text">
            Paste code, choose a language if you want, and get a simple explanation
            back in a structured format.
          </p>
        </header>

        <div className="content-grid">
          <form className="summarizer-form" onSubmit={handleSubmit}>
            <label className="field-label" htmlFor="language">
              Language (Optional)
            </label>
            <select
              id="language"
              className="input-field"
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
            >
              <option value="">Select a language</option>
              <option value="JavaScript">JavaScript</option>
              <option value="TypeScript">TypeScript</option>
              <option value="Python">Python</option>
              <option value="Java">Java</option>
              <option value="C#">C#</option>
              <option value="C++">C++</option>
              <option value="HTML">HTML</option>
              <option value="CSS">CSS</option>
              <option value="SQL">SQL</option>
              <option value="Other">Other</option>
            </select>

            <label className="field-label" htmlFor="code">
              Code Input
            </label>
            <textarea
              id="code"
              className="code-textarea"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              placeholder="Paste your code here..."
              rows="14"
            />

            <div className="form-actions">
              <button className="submit-button" type="submit" disabled={loading}>
                {loading ? 'Summarizing...' : 'Summarize Code'}
              </button>
              {loading ? <p className="status-message">Thinking...</p> : null}
            </div>

            {error ? <p className="error-message">{error}</p> : null}
          </form>

          <section className="output-card">
            <h2>Output</h2>

            <ResultSection
              title="1. Summary"
              content={result.summary}
              placeholder="Your generated summary will appear here."
            />
            <ResultSection
              title="2. Main Purpose"
              content={result.mainPurpose}
              placeholder="The main purpose will appear here."
            />
            <ResultSection
              title="3. Important Functions / Logic"
              content={result.importantFunctionsLogic}
              placeholder="Important functions or logic will appear here."
            />
            <ResultSection
              title="4. Beginner-Friendly Explanation"
              content={result.beginnerFriendlyExplanation}
              placeholder="A beginner-friendly explanation will appear here."
            />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;
