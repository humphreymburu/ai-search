import axios from "axios";

export const SearchEventsFetcher = async (url, parameters) =>
  axios.post(url, parameters);
