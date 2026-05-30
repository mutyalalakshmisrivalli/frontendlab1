const FilterPanel = ({ setFilter }) => {
  return (
    <div className="filter-panel">
      <button onClick={() => setFilter("ALL")}>All</button>
      <button onClick={() => setFilter("AVAILABLE")}>Available</button>
      <button onClick={() => setFilter("UNAVAILABLE")}>Unavailable</button>
    </div>
  );
};

export default FilterPanel;
