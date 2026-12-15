// Loads data/studies.json and keeps track of what the page is showing.

const DATA_URL = new URL('../data/studies.json', import.meta.url);

export const state = {
  data: null,
  activeDifference: null,  // id of the difference highlighted in the grid
};

export async function loadData() {
  const response = await fetch(DATA_URL);
  if (!response.ok) {
    throw new Error(`data/studies.json could not be loaded (HTTP ${response.status}).`);
  }
  return response.json();
}

export function findStudy(id) {
  return state.data.studies.find((study) => study.id === id);
}

export function findDifference(id) {
  return state.data.differences.find((difference) => difference.id === id);
}
