// submit.js

import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import './submit.css';

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/pipelines/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nodes: nodes,
          edges: edges,
        }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      
      // Display alert with results
      alert(
        `Pipeline Analysis Results:\n\n` +
        `Number of Nodes: ${data.num_nodes}\n` +
        `Number of Edges: ${data.num_edge}\n` +
        `Is DAG: ${data.is_dag ? 'Yes' : 'No'}`
      );
    } catch (error) {
      console.error('Error submitting pipeline:', error);
      alert('Error submitting pipeline. Please check that the backend is running on http://localhost:8000');
    }
  };

  return (
    <div className="submit-container">
      <form onSubmit={handleSubmit}>
        <button type="submit" className="submit-button">Submit Pipeline</button>
      </form>
    </div>
  );
}
