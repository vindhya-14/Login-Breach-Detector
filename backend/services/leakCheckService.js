import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const API_URL = process.env.LEAKCHECK_API;

export const fetchBreaches = async (email) => {
  try {
    const response = await axios.get(`${API_URL}?check=${email}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching from LeakCheck:", error.message);
    throw error;
  }
};
