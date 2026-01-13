export const nodeConfigs = {
  input: {
    title: "Input",
    fields: [{ key: "text", label: "Input Text" }],
    handles: [{ id: "output", type: "source", position: "Right" }]
  },

  llm: {
    title: "LLM",
    fields: [
      { key: "system", label: "System Prompt" },
      { key: "user", label: "User Prompt" }
    ],
    handles: [
      { id: "system", type: "target", position: "Left" },
      { id: "output", type: "source", position: "Right" }
    ]
  },

  output: {
    title: "Output",
    fields: [],
    handles: [{ id: "input", type: "target", position: "Left" }]
  },

  text: {
    title: "Text",
    fields: [{ key: "value", label: "Text" }],
    handles: []
  }
};
