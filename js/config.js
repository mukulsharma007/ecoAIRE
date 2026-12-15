// Fixed settings: the three answers, the four parts of H-O-C-E,
// the rows of the comparison grid and the two kinds of difference.

export const ANSWERS = {
  yes: { label: 'Yes', icon: 'check' },
  unsure: { label: 'Not sure', icon: 'question' },
  no: { label: 'No', icon: 'cross' },
};

export const PARTS = {
  H: { name: 'Hypothesis', question: 'What does the study claim?' },
  O: { name: 'Operationalization', question: 'How is the hypothesis tested? Which variables or measures are used?' },
  C: { name: 'Context', question: 'Which ecological or experimental conditions matter?' },
  E: { name: 'Evidence', question: 'Does the evidence support or contradict the hypothesis, or is it neutral?' },
};

// Rows of the comparison grid, each belonging to one part of H-O-C-E.
// "key" is the field in each study's "compare" object in data/studies.json.
export const ROWS = [
  { key: 'question', part: 'H', label: 'What did they ask?' },
  { key: 'method', part: 'O', label: 'How did they test it?' },
  { key: 'diversity', part: 'O', label: 'How did they count diversity?' },
  { key: 'invasion', part: 'O', label: 'How did they measure the invader?' },
  { key: 'place', part: 'C', label: 'Where, and how big?' },
  { key: 'finding', part: 'E', label: 'What did they find?' },
];

export const DIFFERENCE_TYPES = {
  measurement: { title: 'Different ruler', hint: 'Same question, measured another way.', icon: 'ruler' },
  meaning: { title: 'Different idea', hint: 'The question itself is not the same.', icon: 'bulb' },
};
