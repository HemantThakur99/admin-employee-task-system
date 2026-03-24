export const setLS = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const getLS = (key) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : null;
};

export const clearLS = () => {
  localStorage.clear();
};