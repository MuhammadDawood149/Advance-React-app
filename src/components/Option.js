function Option({ questions, dispatch, answer }) {
  return (
    <div className="options">
      {questions.options.map((option, i) => (
        <button
          className={`btn btn-option  ${i === answer ? "answer" : ""} ${
            answer !== null
              ? i === questions.correctOption
                ? "correct"
                : "wrong"
              : ""
          }`}
          key={i}
          disabled={answer !== null}
          onClick={() => dispatch({ type: "newAnswer", payload: i })}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default Option;
