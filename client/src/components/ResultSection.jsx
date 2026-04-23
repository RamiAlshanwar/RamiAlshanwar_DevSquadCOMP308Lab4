function ResultSection({ title, content, placeholder }) {
  return (
    <div className="output-section">
      <h3>{title}</h3>
      <p>{content || placeholder}</p>
    </div>
  );
}

export default ResultSection;
