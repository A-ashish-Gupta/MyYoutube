import axios from "axios";

const base_url = "https://youtube138.p.rapidapi.com";

// Create a generic fetch function
const fetchApi = async (url) => {
  const  options = {
    method: 'GET',
    url: `${base_url}/${url}`,
    headers: {
      'x-rapidapi-key': '7b7eb3359dmsh33865d9d5195d10p18bcc7jsn507a8d8f45c0',
      'x-rapidapi-host': 'youtube138.p.rapidapi.com'
    }
  };

  try {
    const { data } = await axios.request(options);
    return data;
  } catch (error) {
    console.error("Error in fetchApi:", error.response?.data || error.message);
    return null;
  }
};

export const options = {
    method: 'GET',
    url: `${base_url}/${url}`,
    headers: {
      'x-rapidapi-key': '7b7eb3359dmsh33865d9d5195d10p18bcc7jsn507a8d8f45c0',
      'x-rapidapi-host': 'youtube138.p.rapidapi.com'
  }
}

export default fetchApi;
