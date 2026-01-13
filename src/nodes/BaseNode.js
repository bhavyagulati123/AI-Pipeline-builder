// BaseNode.js
// Base component for all node types to reduce code duplication

import { Handle, Position } from 'reactflow';
import './BaseNode.css';

export const BaseNode = ({ 
  id, 
  data,
  title,
  handles = [],
  children,
  className = '',
  style = {}
}) => {
  // Render handles based on configuration
  const renderHandles = () => {
    return handles.map((handle, index) => {
      const handleId = typeof handle.id === 'function' ? handle.id(id) : `${id}-${handle.id}`;
      // Handle position can be Position enum or string
      const position = handle.position === Position.Left || handle.position === 'Left' 
        ? Position.Left 
        : Position.Right;
      const styleObj = handle.style || {};
      
      return (
        <Handle
          key={`${handleId}-${index}`}
          type={handle.type || 'source'}
          position={position}
          id={handleId}
          style={styleObj}
        />
      );
    });
  };

  return (
    <div 
      className={`base-node ${className}`.trim()}
      style={style}
    >
      {renderHandles()}
      <div className="base-node-header">
        <span className="base-node-title">{title}</span>
      </div>
      <div className="base-node-content">
        {children}
      </div>
    </div>
  );
};

