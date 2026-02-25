import { useState, useEffect } from "react";
import {
  LOCAL_STORAGE_KEY_DONORS,
  LOCAL_STORAGE_KEY_REQUESTS,
  bloodGroups
} from "./data";

import Header from "./components/Header";
import Stats from "./components/Stats";
import AddDonorForm from "./components/AddDonorForm";
import Controls from "./components/Controls";
import DonorList from "./components/DonorList";
import Toast from "./components/Toast";

function App() {
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedGroup, setSelectedGroup] = useState("");
  const [searchCity, setSearchCity] = useState("");
  const [requestStatus, setRequestStatus] = useState({});
  const [toasts, setToasts] = useState([]);
  const [sortAvailable, setSortAvailable] = useState(false);

  // ✅ INITIAL LOAD
  useEffect(() => {
    try {
      const storedDonors = JSON.parse(
        localStorage.getItem(LOCAL_STORAGE_KEY_DONORS)
      ) || [];

      const storedRequests = JSON.parse(
        localStorage.getItem(LOCAL_STORAGE_KEY_REQUESTS)
      ) || {};

      if (storedDonors.length > 0) {
        setDonors(storedDonors);
        setRequestStatus(storedRequests);
        setLoading(false);
      } else {
        // 🔥 Fetch only if no local data
        fetch("https://jsonplaceholder.typicode.com/users")
          .then((res) => res.json())
          .then((data) => {
            const mapped = data.map((user) => ({
              id: user.id,
              name: user.name,
              city: user.address.city, // ✅ correct path
              bloodGroup:
                bloodGroups[
                  Math.floor(Math.random() * bloodGroups.length)
                ],
              available: Math.random() > 0.3
            }));

            setDonors(mapped);
            localStorage.setItem(
              LOCAL_STORAGE_KEY_DONORS,
              JSON.stringify(mapped)
            );
            setLoading(false);
          })
          .catch((err) => {
            console.error("API Error:", err);
            setLoading(false);
          });
      }
    } catch (error) {
      console.error("Storage error:", error);
      setLoading(false);
    }
  }, []);

  // ✅ SAVE DONORS
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(
        LOCAL_STORAGE_KEY_DONORS,
        JSON.stringify(donors)
      );
    }
  }, [donors, loading]);

  // ✅ SAVE REQUEST STATUS
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(
        LOCAL_STORAGE_KEY_REQUESTS,
        JSON.stringify(requestStatus)
      );
    }
  }, [requestStatus, loading]);

  const addToast = (msg) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, msg }]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2000);
  };

  const addDonor = (donor) => {
    setDonors((prev) => [...prev, donor]);
    addToast("New donor added!");
  };

  const handleRequest = (id) => {
    setRequestStatus((prev) => ({ ...prev, [id]: true }));
    addToast("Request sent!");
  };

  const removeDonor = (id) => {
    setDonors((prev) => prev.filter((d) => d.id !== id));
    addToast("Donor removed!");
  };

  const handleSort = () => {
    setSortAvailable((prev) => !prev);
    addToast("Sorted by availability");
  };

  let filtered = donors.filter(
    (d) =>
      (selectedGroup ? d.bloodGroup === selectedGroup : true) &&
      (searchCity ? d.city === searchCity : true)
  );

  if (sortAvailable) {
    filtered = [...filtered].sort(
      (a, b) => b.available - a.available
    );
  }

  return (
    <div className="container">
      <Header />
      <Stats donors={donors} requestStatus={requestStatus} />
      <AddDonorForm addDonor={addDonor} />
      <Controls
        selectedGroup={selectedGroup}
        setSelectedGroup={setSelectedGroup}
        searchCity={searchCity}
        setSearchCity={setSearchCity}
        handleSort={handleSort}
      />
      <DonorList
        donors={filtered}
        loading={loading}
        requestStatus={requestStatus}
        handleRequest={handleRequest}
        removeDonor={removeDonor}
      />
      <Toast toasts={toasts} />
    </div>
  );
}

export default App;