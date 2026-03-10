export default function Home() {
  const tools = [
    "Merge PDF",
    "Split PDF",
    "Compress PDF",
    "Word to PDF",
    "PDF to Word",
    "JPG to PDF",
    "Excel to PDF",
    "PPT to PDF",
  ];

  return (
    <div style={{padding:"40px",textAlign:"center"}}>
      <h1 style={{fontSize:"40px",marginBottom:"20px"}}>All PDF Tools</h1>
      <p style={{marginBottom:"40px"}}>
        Convert, merge, split and edit PDFs easily
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
        }}
      >
        {tools.map((tool, index) => (
          <div
            key={index}
            style={{
              padding: "20px",
              border: "1px solid #444",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            {tool}
          </div>
        ))}
      </div>
    </div>
  );
}