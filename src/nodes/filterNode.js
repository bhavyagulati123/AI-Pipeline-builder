// filterNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const FilterNode = ({ id, data }) => {
  const [filterCriteria, setFilterCriteria] = useState(data?.filterCriteria || '');
  const [mode, setMode] = useState(data?.mode || 'include');

  return (
    <BaseNode
      id={id}
      data={data}
      title="Filter"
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
        Mode:
        <select value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="include">Include</option>
          <option value="exclude">Exclude</option>
        </select>
      </label>
      <label>
        Criteria:
        <input 
          type="text" 
          value={filterCriteria} 
          onChange={(e) => setFilterCriteria(e.target.value)} 
          placeholder="Enter filter criteria"
        />
      </label>
    </BaseNode>
  );
}

