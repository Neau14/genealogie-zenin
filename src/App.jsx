import React from 'react';
import Tree from './components/Tree';
import { familyTree } from './data';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Généalogie Zenin</h1>
        <p>La lignée de la famille Zenin</p>
      </header>
      <main>
        <Tree data={familyTree} />
      </main>
      <div className="legend">
        <div className="legend-item"><span>👑</span> Patriarche</div>
        <div className="legend-item"><span>💀</span> Décédé(e)</div>
      </div>
    </div>
  );
}

export default App;
