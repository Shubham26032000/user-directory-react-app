import { useState, type ChangeEvent } from "react";
interface SearchBoxProps {
  filterUserName: (username: string) => void;
}
const SearchBox = ({ filterUserName }: SearchBoxProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const updateSearchQuery = (e: ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    const value = e.target.value;
    setSearchQuery(value);
    filterUserName(value);
  };
  return (
    <>
      <div className="searchBox">
        <form>
          <input
            type="text"
            value={searchQuery}
            onChange={updateSearchQuery}
            placeholder="Search user name"
          />
        </form>
      </div>
    </>
  );
};

export { SearchBox };
