import { useState } from "react";

function SubmitPaper() {
  const [paper, setPaper] = useState({
    title: "",
    abstract: "",
    keywords: ""
  });

  const [fileName, setFileName] = useState("");
  const [wordCount, setWordCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [submissions, setSubmissions] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPaper({ ...paper, [name]: value });

    if (name === "abstract") {
      setWordCount(value.trim().split(/\s+/).filter(Boolean).length);
    }
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (file && file.type === "application/pdf") {
      setFileName(file.name);
    } else {
      alert("Please upload PDF file only!");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const newSubmission = {
        ...paper,
        fileName,
        status: "Pending"
      };

      setSubmissions([...submissions, newSubmission]);
      setPaper({ title: "", abstract: "", keywords: "" });
      setFileName("");
      setWordCount(0);
      setLoading(false);
    }, 1500);
  };

  const theme = darkMode ? styles.darkContainer : styles.container;

  return (
    <div style={theme}>
      <div style={styles.card}>
        <div style={styles.headerRow}>
          <h2>📄 Submit Research Paper</h2>
          <button
            style={styles.toggleBtn}
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            name="title"
            placeholder="Paper Title"
            value={paper.title}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <textarea
            name="abstract"
            placeholder="Abstract..."
            value={paper.abstract}
            onChange={handleChange}
            style={styles.textarea}
            required
          />
          <small>Word Count: {wordCount}</small>

          <input
            name="keywords"
            placeholder="Keywords"
            value={paper.keywords}
            onChange={handleChange}
            style={styles.input}
          />

          <div style={styles.uploadBox}>
            <input
              type="file"
              accept=".pdf"
              onChange={handleFile}
              style={{ display: "none" }}
              id="fileUpload"
            />
            <label htmlFor="fileUpload" style={{ cursor: "pointer" }}>
              Drag & Drop or Click to Upload PDF
            </label>
            {fileName && <p style={{ marginTop: "10px" }}>📎 {fileName}</p>}
          </div>

          <button type="submit" style={styles.submitBtn}>
            {loading ? "Submitting..." : "🚀 Submit Paper"}
          </button>
        </form>

        {/* Submission History */}
        {submissions.length > 0 && (
          <div style={{ marginTop: "30px" }}>
            <h4>📑 Submission History</h4>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>File</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((sub, index) => (
                  <tr key={index}>
                    <td>{sub.title}</td>
                    <td>{sub.fileName}</td>
                    <td>
                      <span style={styles.badge}>
                        {sub.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to right, #2c3e50, #4ca1af)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  darkContainer: {
    minHeight: "100vh",
    background: "#121212",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  card: {
    background: "white",
    padding: "30px",
    width: "500px",
    borderRadius: "15px",
    boxShadow: "0 15px 30px rgba(0,0,0,0.3)"
  },
  headerRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  toggleBtn: {
    padding: "6px 10px",
    cursor: "pointer"
  },
  input: {
    width: "100%",
    padding: "10px",
    marginTop: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },
  textarea: {
    width: "100%",
    padding: "10px",
    marginTop: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    height: "80px"
  },
  uploadBox: {
    marginTop: "20px",
    padding: "20px",
    border: "2px dashed #999",
    borderRadius: "10px",
    textAlign: "center"
  },
  submitBtn: {
    width: "100%",
    marginTop: "20px",
    padding: "12px",
    background: "#2c3e50",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },
  table: {
    width: "100%",
    marginTop: "10px",
    borderCollapse: "collapse"
  },
  badge: {
    padding: "5px 10px",
    backgroundColor: "orange",
    color: "white",
    borderRadius: "5px"
  }
};

export default SubmitPaper;