import axios from "axios";
import { headers } from "../config/headers.js";

export async function fetchHTML(url) {
  const res = await axios.get(url, { headers });
  return res.data;
}

export async function fetchJSON(url) {
  const res = await axios.get(url, { headers });
  return res.data;
}