import { useEffect, useState } from "react";
import "./App.css";
import { getUser } from "./service/UserService";
import type { User } from "./types";
import { Loader } from "./utils/Loader";
import { UserDirectory } from "./components/UserDirectory";

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setLoading] = useState(false);
  const [isApiFailed, setApiFailed] = useState("");

  useEffect(() => {
    setLoading(true);
    getUser()
      .then(setUsers)
      .catch((error: Error) => {
        setApiFailed(error.message);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Loader isLoading={isLoading} message="Loading..." />

      {isApiFailed !== "" ? (
        <p>There is an error while fechting data. kindly refresh the page..!</p>
      ) : (
        <>
          <h1>User Directory</h1>
          <UserDirectory usersData={users} />
        </>
      )}
    </>
  );
}

export default App;
