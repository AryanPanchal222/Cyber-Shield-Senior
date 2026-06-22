import { useEffect, useState } from "react";
import axios from "axios";

function PoliceDashboard() {
  const [alerts, setAlerts] = useState([]);
  const [reports, setReports] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/alerts")
      .then(res => setAlerts(res.data));

    axios.get("http://127.0.0.1:5000/scam-reports")
      .then(res => setReports(res.data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>👮 Police Dashboard</h1>

      <div style={{
        display: "flex",
        gap: "20px",
        marginBottom: "20px"
      }}>
        <div style={card}>
          🚨 SOS Alerts
          <h2>{alerts.length}</h2>
        </div>

        <div style={card}>
          📞 Scam Reports
          <h2>{reports.length}</h2>
        </div>
      </div>

      <h2>Recent Scam Reports</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Description</th>
            <th>Image</th>
          </tr>
        </thead>

        <tbody>
          {reports.map(report => (
            <tr key={report.id}>
              <td>{report.id}</td>
              <td>{report.description}</td>
              <td>{report.image}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const card = {
  padding: "20px",
  background: "#eee",
  borderRadius: "10px",
  minWidth: "200px"
};

export default PoliceDashboard;