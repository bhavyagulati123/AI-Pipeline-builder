// textNode.js

import { useState, useEffect, useRef } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';
import { useUpdateNodeInternals } from "reactflow";

export const TextNode = ({ id, data }) => {
  const updateNodeInternals = useUpdateNodeInternals();

  const [currText, setCurrText] = useState(data?.text || '[[input]]');
  const textareaRef = useRef(null);

  // Parse [[variable]] syntax to extract variable names
  const extractVariables = (text) => {
    const regex = /\[\[(\w+)\]\]/g;
    const matches = [];
    let match;
    while ((match = regex.exec(text)) !== null) {
      matches.push(match[1]);
    }
    return [...new Set(matches)]; // Remove duplicates
  };

  const variables = extractVariables(currText);

  const handleTextChange = (e) => {
    const newText = e.target.value;
    setCurrText(newText);
  };


  useEffect(() => {
    if (!textareaRef.current) return;

    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";

    // Tell React Flow the node changed size
    updateNodeInternals(id);
  }, [currText, id, updateNodeInternals]);

  // Generate handles for variables
  const variableHandles = variables.map((varName, index) => ({
    type: 'target',
    position: Position.Left,
    id: varName,
    style: {
      top: `${((index + 1) * 100) / (variables.length + 1)}%`
    }
  }));

  const allHandles = [
    ...variableHandles,
    {
      type: 'source',
      position: Position.Right,
      id: 'output'
    }
  ];

  return (
    <BaseNode
      id={id}
      data={data}
      title="Text"
      handles={allHandles}

    >
      <label>
        Text:
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          rows={1}
          style={{
            resize: 'none',
            overflow: 'hidden',
            width: '100%',
            boxSizing: 'border-box'
          }}
        />
      </label>
    </BaseNode>
  );
}
