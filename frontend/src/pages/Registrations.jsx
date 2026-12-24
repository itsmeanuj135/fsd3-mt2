export default function Registrations({ registrations }) {
  return (
    <section>
      <h1>Registered Students</h1>
      <div className="panel table-wrap">
        <table>
          <thead><tr><th>Student</th><th>Roll Number</th><th>Email</th><th>Department</th><th>Event</th></tr></thead>
          <tbody>
            {registrations.map((item) => (
              <tr key={item._id}>
                <td>{item.studentName}</td>
                <td>{item.rollNumber}</td>
                <td>{item.email}</td>
                <td>{item.department}</td>
                <td>{item.eventId?.title || "Event deleted"}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!registrations.length && <p className="empty">No registrations found.</p>}
      </div>
    </section>
  );
}
