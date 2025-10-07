const API_URL = process.env.NODE_ENV === 'production' 
  ? 'https://inkflow-api.onrender.com/api'
  : 'http://localhost:8080/api'

export { API_URL }