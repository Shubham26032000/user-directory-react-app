import { type User } from "../types";

const BASE_URL = "https://jsonplaceholder.typicode.com/userss";

const getUser = async (): Promise<User[]> => {
  const response = await fetch(BASE_URL);
  return response.json();
};

export { getUser };
