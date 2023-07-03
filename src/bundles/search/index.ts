import axios from "axios";

export const SearchFetcher = async (url, parameters) =>
  axios.post(url, parameters);
