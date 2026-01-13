// transformNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TransformNode = ({ id, data }) => {
  const [transformType, setTransformType] = useState(data?.transformType || 'uppercase');
  const [description, setDescription] = useState(data?.description || 'Transform data');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Transform"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: 'input'
        },
        {
          type: 'source',
          position: Position.Right,
          id: 'output'
        }
      ]}
    >
      <label>
        Type:
        <select value={transformType} onChange={(e) => setTransformType(e.target.value)}>
          <option value="uppercase">Uppercase</option>
          <option value="lowercase">Lowercase</option>
          <option value="reverse">Reverse</option>
          <option value="trim">Trim</option>
        </select>
      </label>
      <label>
        Description:
        <input 
          type="text" 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
        />
      </label>
    </BaseNode>
  );
}

