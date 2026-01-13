// splitNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const SplitNode = ({ id, data }) => {
  const [separator, setSeparator] = useState(data?.separator || ',');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Split"
      handles={[
        {
          type: 'target',
          position: Position.Left,
          id: 'input'
        },
        {
          type: 'source',
          position: Position.Right,
          id: 'output1',
          style: { top: '40%' }
        },
        {
          type: 'source',
          position: Position.Right,
          id: 'output2',
          style: { top: '60%' }
        }
      ]}
    >
      <label>
        Separator:
        <input 
          type="text" 
          value={separator} 
          onChange={(e) => setSeparator(e.target.value)} 
          placeholder="Split separator"
        />
      </label>
      <span>Splits input into multiple outputs.</span>
    </BaseNode>
  );
}

