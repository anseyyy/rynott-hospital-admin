import React, { useEffect, useState } from 'react';
import { Container, Table, Card } from 'react-bootstrap';
import './Admin.css'; // custom CSS file

function Admin() {
  const [appointments, setAppointments] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);

  // Fetch data from backend
  useEffect(() => {
    // Appointments
    fetch('https://rynot-hospital-server.onrender.com/appointments')
      .then(res => res.json())
      .then(data => setAppointments(data))
      .catch(err => console.error(err));

    // Contacts
    fetch('https://rynot-hospital-server.onrender.com/contacts')
      .then(res => res.json())
      .then(data => setContacts(data))
      .catch(err => console.error(err));

    // Feedback
    fetch('https://rynot-hospital-server.onrender.com/feedback')
      .then(res => res.json())
      .then(data => setFeedbacks(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <Container className="mt-5 admin-container">
      {/* Appointment Dashboard */}
      <Card className="shadow-lg border-0 mb-5">
        <Card.Header className="bg-primary text-white text-center">
          <h3 className="fw-bold">📋 Appointment Dashboard</h3>
          <p className="mb-0">Manage patient bookings and confirmations</p>
        </Card.Header>
        <Card.Body>
          {appointments.length > 0 ? (
            <Table striped bordered hover responsive className="align-middle text-center">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Patient Name</th>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Phone</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((appt, index) => (
                  <tr key={appt._id}>
                    <td>{index + 1}</td>
                    <td className="fw-semibold">{appt.patientName}</td>
                    <td>{appt.doctor}</td>
                    <td>{new Date(appt.date).toLocaleDateString()}</td>
                    <td>{appt.timeSlot}</td>
                    <td>{appt.phoneNumber}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <p className="text-muted text-center">No appointments found</p>
          )}
        </Card.Body>
      </Card>

      {/* Contact Messages Dashboard */}
      <Card className="shadow-lg border-0 mb-5">
        <Card.Header className="bg-success text-white text-center">
          <h3 className="fw-bold">📩 Contact Messages</h3>
          <p className="mb-0">View messages submitted from Contact Us page</p>
        </Card.Header>
        <Card.Body>
          {contacts.length > 0 ? (
            <Table striped bordered hover responsive className="align-middle text-center">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Message</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((contact, index) => (
                  <tr key={contact._id}>
                    <td>{index + 1}</td>
                    <td className="fw-semibold">{contact.name}</td>
                    <td>{contact.email}</td>
                    <td>{contact.message}</td>
                    <td>{new Date(contact.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <p className="text-muted text-center">No contact messages found</p>
          )}
        </Card.Body>
      </Card>

      {/* Feedback Dashboard */}
      <Card className="shadow-lg border-0">
        <Card.Header className="bg-info text-white text-center">
          <h3 className="fw-bold">💬 Feedback</h3>
          <p className="mb-0">View feedback submitted by users</p>
        </Card.Header>
        <Card.Body>
          {feedbacks.length > 0 ? (
            <Table striped bordered hover responsive className="align-middle text-center">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Feedback</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {feedbacks.map((fb, index) => (
                  <tr key={fb._id}>
                    <td>{index + 1}</td>
                    <td className="fw-semibold">{fb.name}</td>
                    <td>{fb.email}</td>
                    <td>{fb.feedback}</td>
                    <td>{new Date(fb.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <p className="text-muted text-center">No feedback found</p>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Admin