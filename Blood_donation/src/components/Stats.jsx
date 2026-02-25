function Stats({ donors, requestStatus }) {
  return (
    <div className="stats">
      <div className="stat-card">
        <h3>{donors.length}</h3>
        <p>Total Donors</p>
      </div>

      <div className="stat-card">
        <h3>{donors.filter(d => d.available).length}</h3>
        <p>Available Donors</p>
      </div>

      <div className="stat-card">
        <h3>{Object.keys(requestStatus).length}</h3>
        <p>Requests Sent</p>
      </div>
    </div>
  );
}

export default Stats;