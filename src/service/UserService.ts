import { type User } from "../types";

const BASE_URL = "https://jsonplaceholder.typicode.com/userss";

const getUser = async (): Promise<User[]> => {
  const response = await fetch(BASE_URL);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
};

export { getUser };
