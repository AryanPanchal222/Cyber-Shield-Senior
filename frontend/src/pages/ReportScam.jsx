import { useState } from "react";
import axios from "axios";

function ReportScam() {
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");

  const submitReport = async () => {
    const formData = new FormData();

    formData.append("description", description);

    if (image) {
      formData.append("image", image);
    }

    const res = await axios.post(
      "http://127.0.0.1:5000/report-scam",
      formData
    );

    setMessage(res.data.message);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📞 Report Scam</h1>

      <textarea
        rows="5"
        cols="50"
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
      />

      <br /><br />

      <input
        type="file"
        onChange={(e) =>
          setImage(e.target.files[0])
        }
      />

      <br /><br />

      <button onClick={submitReport}>
        Submit Report
      </button>

      <h3>{message}</h3>
    </div>
  );
}

export default ReportScam;