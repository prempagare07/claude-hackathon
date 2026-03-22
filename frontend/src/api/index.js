import axios from 'axios';

// During local dev: set to Person A's machine IP, e.g. 'http://192.168.1.45:8000/api'
// After Railway deploy: swap to your Railway URL
const BASE_URL = 'http://localhost:8000/api';

export const communicateAPI = async (text, recipientType = 'general') => {
  const res = await axios.post(`${BASE_URL}/communicate`, {
    text,
    recipient_type: recipientType,
  });
  return res.data;
};

export const explainAPI = async (text, readingLevel = 'simple') => {
  const res = await axios.post(`${BASE_URL}/explain`, {
    text,
    reading_level: readingLevel,
  });
  return res.data;
};

export const moodAPI = async (imageUri) => {
  const formData = new FormData();
  formData.append('file', {
    uri: imageUri,
    type: 'image/jpeg',
    name: 'frame.jpg',
  });
  const res = await axios.post(`${BASE_URL}/mood`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
};
