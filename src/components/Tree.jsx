import React, { useRef, useEffect, useState } from 'react';
import './Tree.css';

const aliveNames = ["Aito Zenin", "Ryu Zenin", "Yaiko Zenin", "Shinjiki Zenin", "Kyojin Zenin"];
const crownNames = ["Aito Zenin", "Zaheen Zenin", "Shu Zenin", "Kyoraku Zenin", "Shinra Zenin"];
const isDead = (name) => name && !aliveNames.includes(name);
const hasCrown = (name) => name && crownNames.includes(name);

const TreeNode = ({ node }) => {
  return (
    <li>
      {node.isHidden ? (
        <div className="node-wrapper hidden-node">
          <div className="pass-through-line"></div>
          <div className="node-card" style={{ opacity: 0, pointerEvents: 'none' }}>
            <span className="node-name">Dummy</span>
          </div>
        </div>
      ) : (
        <div className="node-wrapper">
          <div className="node-card">
            {hasCrown(node.name) && <span className="crown-icon" title="Chef de clan">👑</span>}
            {node.photo && <img src={node.photo} alt={node.name} className="node-photo" />}
            <span className="node-name">{node.name}</span>
            {isDead(node.name) && <span className="skull-icon" title="Décédé(e)">💀</span>}
          </div>
          {node.partner && (
            <>
              <div className="partner-line"></div>
              <div className="node-card partner-card">
                {hasCrown(node.partner) && <span className="crown-icon" title="Chef de clan">👑</span>}
                <span className="node-name">{node.partner}</span>
                {isDead(node.partner) && <span className="skull-icon" title="Décédé(e)">💀</span>}
              </div>
            </>
          )}
        </div>
      )}
      {node.children && node.children.length > 0 && (
        <ul>
          {node.children.map((child) => (
            <TreeNode key={child.id} node={child} />
          ))}
        </ul>
      )}
    </li>
  );
};

const Tree = ({ data }) => {
  const containerRef = useRef(null);
  const treeRef = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      if (containerRef.current && treeRef.current) {
        // Reset scale briefly to measure natural size
        treeRef.current.style.transform = 'scale(1)';
        
        const containerWidth = containerRef.current.clientWidth;
        const containerHeight = containerRef.current.clientHeight;
        const treeWidth = treeRef.current.scrollWidth;
        const treeHeight = treeRef.current.scrollHeight;
        
        // Calculate scale to fit with a bit of padding (40px)
        const scaleX = (containerWidth - 40) / treeWidth;
        const scaleY = (containerHeight - 40) / treeHeight;
        const newScale = Math.min(scaleX, scaleY, 1);
        
        setScale(newScale);
      }
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    
    // Small delay to ensure layout is done before initial scale
    setTimeout(updateScale, 50);
    
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return (
    <div className="tree-container" ref={containerRef}>
      <div 
        className="tree" 
        ref={treeRef}
        style={{ transform: `scale(${scale})`, transformOrigin: 'top center', transition: 'transform 0.3s ease' }}
      >
        <ul>
          <TreeNode node={data} />
        </ul>
      </div>
    </div>
  );
};

export default Tree;
