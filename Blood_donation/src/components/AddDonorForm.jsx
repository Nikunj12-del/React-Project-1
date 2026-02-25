import { bloodGroups, indianCities } from "../data";

function AddDonorForm({ addDonor }) {

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const donor = {
      id: Date.now(),
      name: form.name.value.trim(),
      bloodGroup: form.bloodGroup.value,
      city: form.city.value,
      available: form.available.checked
    };

    addDonor(donor);
    form.reset();
  };

  return (
    <div className="form-section">
      <h3>Add New Donor</h3>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          required
        />

        <select name="bloodGroup" required>
          {bloodGroups.map(bg => (
            <option key={bg} value={bg}>
              {bg}
            </option>
          ))}
        </select>

        <select name="city" required>
          {indianCities.map(city => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>

        <label>
          Available
          <input
            type="checkbox"
            name="available"
            defaultChecked
          />
        </label>

        <button type="submit">
          Add Donor
        </button>
      </form>
    </div>
  );
}

export default AddDonorForm;