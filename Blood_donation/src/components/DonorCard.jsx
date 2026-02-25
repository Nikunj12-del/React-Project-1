function DonorCard({ donor, requestStatus, handleRequest, removeDonor }) {
  return (
    <div className="card">
      <h3>{donor.name}</h3>
      <p><strong>Blood Group:</strong> {donor.bloodGroup}</p>
      <p><strong>City:</strong> {donor.city}</p>

      <p className={donor.available ? "available" : "not-available"}>
        {donor.available ? "Available" : "Not Available"}
      </p>

      <button
        disabled={!donor.available || requestStatus[donor.id]}
        className={requestStatus[donor.id] ? "sent" : "request"}
        onClick={() => handleRequest(donor.id)}
        
      >
        {requestStatus[donor.id] ? "Request Sent ✅" : "Request Help"}
      </button>

      <button className="remove" onClick={() => removeDonor(donor.id)}>
        Remove Donor
      </button>
    </div>
  );
}

export default DonorCard;