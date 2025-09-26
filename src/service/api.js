import axios from "axios";

const API_URI = "https://youtube-v31.p.rapidapi.com";

const options = {
  params: {
    maxResults: "50",
  },
  headers: {
    "x-rapidapi-key": "74b6171a9dmsh47d6a663aab8628p14adccjsn7ee4ce380d54",
    "x-rapidapi-host": "youtube-v31.p.rapidapi.com",
  },
};

export async function fetchData(url) {
  const request = await axios.get(`${API_URI}/${url}`, options);
  const response = request.data;
  return response;
}
