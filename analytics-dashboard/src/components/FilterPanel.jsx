const FilterPanel = ({ filter, setFilter }) => {
  return (
    <select
      className="border p-2 rounded-lg"
      value={filter}
      onChange={(e) =>
        setFilter(e.target.value)
      }
    >
      <option value="All">All</option>
      <option value="Active">
        Active
      </option>
      <option value="Inactive">
        Inactive
      </option>
      <option value="Pending">
        Pending
      </option>
    </select>
  );
};

export default FilterPanel;