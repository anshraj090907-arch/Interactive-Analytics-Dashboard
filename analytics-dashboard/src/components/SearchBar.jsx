const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search customer..."
      className="border p-2 rounded-lg w-full"
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
    />
  );
};

export default SearchBar;