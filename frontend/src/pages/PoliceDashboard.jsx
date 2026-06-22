import { useEffect, useState } from "react";
import axios from "axios";

function PoliceDashboard() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    axios
      .get("http://127.0.0.1:5000/alerts")
      .then((res) => setAlerts(res.data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>👮 Police Dashboard</h1>

      <h3>Total Alerts: {alerts.length}</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Latitude</th>
            <th>Longitude</th>
            <th>Timestamp</th>
          </tr>
        </thead>

        <tbody>
          {alerts.map((alert) => (
            <tr key={alert.id}>
              <td>{alert.id}</td>
              <td>{alert.latitude}</td>
              <td>{alert.longitude}</td>
              <td>{alert.timestamp}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PoliceDashboard;