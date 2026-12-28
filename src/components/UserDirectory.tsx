import { useEffect, useState } from "react";
import { SearchBox } from "./SearchBox";
import type { User } from "../types";
import { UserCard } from "./UserCard";

interface UserDirectoryProps {
  usersData: User[];
}
const UserDirectory = ({ usersData }: UserDirectoryProps) => {
  const [filterData, setFilterData] = useState("");
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    console.log("Run first time ", usersData);
    setUsers(usersData);
  });

  const filterUsername = (username: string) => {
    setFilterData(username);
  };

  const filterUsers = () => {
    return users.filter(
      (user) =>
        filterData == "" ||
        user.name.toLowerCase().startsWith(filterData.toLowerCase()),
    );
  };

  return (
    <>
      <SearchBox filterUserName={filterUsername} />
      <hr />
      {filterUsers().length === 0 ? (
        <p>No match found with "{filterData}" </p>
      ) : (
        <div className="cardHolder">
          {filterUsers().map((user) => (
            <UserCard user={user} key={user.id} />
          ))}
        </div>
      )}
    </>
  );
};

export { UserDirectory };
