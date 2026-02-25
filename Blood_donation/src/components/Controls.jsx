import { bloodGroups, indianCities } from "../data";

function Controls({
  selectedGroup,
  setSelectedGroup,
  searchCity,
  setSearchCity,
  handleSort
}) {
  return (
    <div className="controls">
      {/* Blood Group Filter */}
      <select
        value={selectedGroup}
        onChange={(e) => setSelectedGroup(e.target.value)}
      >
        <option value="">All Blood Groups</option>
        {bloodGroups.map((bg) => (
          <option key={bg} value={bg}>
            {bg}
          </option>
        ))}
      </select>

      {/* City Filter */}
      <select
        value={searchCity}
        onChange={(e) => setSearchCity(e.target.value)}
      >
        <option value="">All Cities</option>
        {indianCities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>

      {/* Sort Button */}
      <button onClick={handleSort}>
        Sort by Availability
      </button>
    </div>
  );
}

export default Controls;