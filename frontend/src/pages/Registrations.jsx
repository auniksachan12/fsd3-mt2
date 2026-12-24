function Registrations({ registrations }) {
  return (
    <div className="container">
      <h1>Registered Students</h1>

      {registrations.map((student) => (
        <div className="event-card" key={student._id}>
          <h3>{student.studentName}</h3>

          <p>Roll Number: {student.rollNumber}</p>
          <p>Email: {student.email}</p>
          <p>Department: {student.department}</p>

          <p>
            Event: {student.eventId?.title || "Event unavailable"}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Registrations;