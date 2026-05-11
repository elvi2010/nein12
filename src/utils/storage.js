export const load = (key, defaultValue) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

export const save = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};