function Option({ questions }) {
  return (
    <div className="options">
      {questions.options.map((option, i) => (
        <button className="btn btn-option" key={i}>
          {option}
        </button>
      ))}
    </div>
  );
}

export default Option;
