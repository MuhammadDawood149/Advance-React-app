function StartScreen({ NumQuestions, dispatch }) {
  return (
    <div className="start">
      <h2>Welcome to the React Quiz!</h2>
      <h3>{NumQuestions} Question To Test Your React Mastery</h3>
      <button
        onClick={() => dispatch({ type: "gameStart" })}
        className="btn btn-ui"
      >
        Let's start
      </button>
    </div>
  );
}

export default StartScreen;
