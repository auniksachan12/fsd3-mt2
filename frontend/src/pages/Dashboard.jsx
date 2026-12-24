function Dashboard({ events, registrations }) {
  return (
    <div className="container">
      <h1>Campus Event Dashboard</h1>

      <div className="dashboard-cards">
        <div className="card">
          <h2>Total Events</h2>
          <h1>{events.length}</h1>
        </div>

        <div className="card">
          <h2>Total Registrations</h2>
          <h1>{registrations.length}</h1>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;