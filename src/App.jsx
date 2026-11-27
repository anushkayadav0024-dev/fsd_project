import { useState } from "react";

const startingRequests = [
  {
    id: "TR-1048",
    name: "Maya Chen",
    route: "North campus to Airport",
    passengers: 3,
    status: "Pending",
  },
  {
    id: "TR-1047",
    name: "Jordan Lee",
    route: "Riverside office to City centre",
    passengers: 5,
    status: "Allocated",
    vehicle: "Toyota HiAce",
    driver: "Ava Patel",
  },
  {
    id: "TR-1046",
    name: "Sam Rivera",
    route: "West depot to North campus",
    passengers: 2,
    status: "Pending",
  },
];

const vehicles = [
  { name: "Ford Transit", seats: 8 },
  { name: "Toyota HiAce", seats: 6 },
  { name: "Mercedes Sprinter", seats: 12 },
  { name: "Renault Trafic", seats: 5 },
];

const drivers = ["Ava Patel", "Liam Johnson", "Ethan Brown"];

function App() {
  const [requests, setRequests] = useState(startingRequests);
  const [selectedId, setSelectedId] = useState("TR-1048");
  const [filter, setFilter] = useState("All");
  const [vehicle, setVehicle] = useState("");
  const [driver, setDriver] = useState("");
  const [message, setMessage] = useState("");

  const selectedRequest = requests.find(
    (request) => request.id === selectedId,
  );
  const pendingCount = requests.filter(
    (request) => request.status === "Pending",
  ).length;
  const allocatedCount = requests.length - pendingCount;

  const availableVehicles = vehicles.filter((item) => {
    const isUsed = requests.some(
      (request) =>
        request.status === "Allocated" && request.vehicle === item.name,
    );
    return !isUsed && selectedRequest && item.seats >= selectedRequest.passengers;
  });

  const availableDrivers = drivers.filter(
    (name) =>
      !requests.some(
        (request) => request.status === "Allocated" && request.driver === name,
      ),
  );

  const shownRequests = requests.filter(
    (request) => filter === "All" || request.status === filter,
  );

  function selectRequest(request) {
    setSelectedId(request.id);
    setVehicle("");
    setDriver("");
    setMessage("");
  }

  function allocateRequest(event) {
    event.preventDefault();
    if (!selectedRequest || !vehicle || !driver) return;

    const updatedRequests = requests.map((request) =>
      request.id === selectedId
        ? { ...request, status: "Allocated", vehicle, driver }
        : request,
    );
    setRequests(updatedRequests);
    setMessage(`${selectedId} has been allocated.`);

    const nextRequest = updatedRequests.find(
      (request) => request.status === "Pending",
    );
    setSelectedId(nextRequest ? nextRequest.id : "");
    setVehicle("");
    setDriver("");
  }

  return (
    <main className="container">
      <header>
        <p className="eyebrow">TRANSPORT MANAGEMENT</p>
        <h1>Transport Allocation</h1>
        <p className="subtitle">Assign vehicles and drivers to transport requests.</p>
      </header>

      <section className="summary">
        <div className="summary-card">
          <span>Total requests</span>
          <strong>{requests.length}</strong>
        </div>
        <div className="summary-card">
          <span>Pending</span>
          <strong>{pendingCount}</strong>
        </div>
        <div className="summary-card">
          <span>Allocated</span>
          <strong>{allocatedCount}</strong>
        </div>
      </section>

      <div className="columns">
        <section className="panel">
          <h2>Transport requests</h2>
          <p className="hint">Select a pending request to assign transport.</p>

          <div className="filters">
            {["All", "Pending", "Allocated"].map((status) => (
              <button
                key={status}
                className={filter === status ? "filter active" : "filter"}
                onClick={() => setFilter(status)}
              >
                {status}
              </button>
            ))}
          </div>

          {shownRequests.map((request) => (
            <button
              className={
                selectedId === request.id ? "request selected" : "request"
              }
              key={request.id}
              onClick={() =>
                request.status === "Pending" && selectRequest(request)
              }
            >
              <span>
                <strong>{request.id} · {request.name}</strong>
                <small>{request.route}</small>
                <small>{request.passengers} passengers</small>
              </span>
              <span className={`status ${request.status.toLowerCase()}`}>
                {request.status}
              </span>
            </button>
          ))}
        </section>

        <section className="panel">
          <h2>Assign transport</h2>
          {message && <p className="message">{message}</p>}

          {selectedRequest ? (
            <form onSubmit={allocateRequest}>
              <p className="selected-route">{selectedRequest.route}</p>
              <p className="hint">{selectedRequest.passengers} passengers</p>

              <label htmlFor="vehicle">Vehicle</label>
              <select
                id="vehicle"
                value={vehicle}
                onChange={(event) => setVehicle(event.target.value)}
                required
              >
                <option value="">Choose a vehicle</option>
                {availableVehicles.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name} ({item.seats} seats)
                  </option>
                ))}
              </select>

              <label htmlFor="driver">Driver</label>
              <select
                id="driver"
                value={driver}
                onChange={(event) => setDriver(event.target.value)}
                required
              >
                <option value="">Choose a driver</option>
                {availableDrivers.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>

              <button className="allocate-button" type="submit">
                Allocate request
              </button>
            </form>
          ) : (
            <p className="hint">All pending requests have been allocated.</p>
          )}
        </section>
      </div>
    </main>
  );
}

export default App;
