// conditionNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const ConditionNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || 'true');
  const [operator, setOperator] = useState(data?.operator || 'equals');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Condition"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: 'input'
        },
        {
          type: 'source',
          position: Position.Right,
          id: 'true',
          style: { top: '30%' }
        },
        {
          type: 'source',
          position: Position.Right,
          id: 'false',
          style: { top: '70%' }
        }
      ]}
    >
      <label>
        Operator:
        <select value={operator} onChange={(e) => setOperator(e.target.value)}>
          <option value="equals">Equals</option>
          <option value="greater">Greater Than</option>
          <option value="less">Less Than</option>
          <option value="contains">Contains</option>
        </select>
      </label>
      <label>
        Value:
        <input 
          type="text" 
          value={condition} 
          onChange={(e) => setCondition(e.target.value)} 
        />
      </label>
    </BaseNode>
  );
}

