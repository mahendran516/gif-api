import React from "react";
import { Input } from "./input";
import { Button } from "./button";

interface Props {
  query: string;
  setQuery: (value: string) => void;
}
const SearchBar: React.FC<Props> = ({ query, setQuery }) => {

  const handeClear = () =>{
    setQuery("");
  }
  return (
   <div className="flex gap-4 items-center">
    <Input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search for a mood"
    />
  <Button onClick={handeClear}>Clear</Button>
   </div>
  );
};

export default SearchBar;
