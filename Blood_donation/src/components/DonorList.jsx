import DonorCard from "./DonorCard";

function DonorList({ donors, loading, requestStatus, handleRequest, removeDonor }) {
  if (loading) return <div className="spinner"></div>;
  if (donors.length === 0) return <p style={{ textAlign: "center" }}>No donors found.</p>;

  return (
    <div className="card-container">
      {donors.map(donor => (
        <DonorCard
          key={donor.id}
          donor={donor}
          requestStatus={requestStatus}
          handleRequest={handleRequest}
          removeDonor={removeDonor}
        />
      ))}
    </div>
  );
}

export default DonorList;