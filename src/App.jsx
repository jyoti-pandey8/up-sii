import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>PDF Viewer</h1>
      <section >
        <h2>Hindi PDF</h2>
        <iframe
          src="/src/assets/hindi.pdf"
          width="100%"
          height="800px"
          title="Hindi PDF"
        ></iframe>
      </section>
      <section>
        <h2>PYQ1 PDF</h2>
        <iframe
          src="/src/assets/pyq1.pdf"
          width="100%"
          height="800px"
          title="PYQ1 PDF"
        ></iframe>
      </section>
    </div>
  );
}

export default App;
