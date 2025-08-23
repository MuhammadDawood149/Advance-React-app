function NextButton({ dispatch, answer, NumQuestions, index }) {
  if (answer === null) return null;
  if (index < NumQuestions - 1) {
    return (
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "nextQuestion" })}
      >
        Next
      </button>
    );
  }
  if (index === NumQuestions - 1) {
    return (
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "GameFinished" })}
      >
        finish
      </button>
    );
  }
}

export default NextButton;
