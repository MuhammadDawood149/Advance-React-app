import { useEffect, useReducer } from "react";
import Header from "./Header";
import Main from "./Main";
import Error from "./Error";
import Loader from "./Loader";
import StartScreen from "./StartScreen";
import Question from "./Question";
import NextButton from "./NextButton";
import Progress from "./Progress";
import Finished from "./Finished";
import ReStartButton from "./ReStartButton";
import Timer from "./Timer";
function reducer(state, action) {
  switch (action.type) {
    case "dataRecived":
      return { ...state, questions: action.data, status: "ready" };
    case "dataFailed":
      return { ...state, status: "error" };
    case "gameStart":
      return {
        ...state,
        status: "active",
        timeRemaining: state.questions.length * 30,
      };
    case "newAnswer":
      const question = state.questions.at(state.index);
      return {
        ...state,
        answer: action.payload,
        points:
          action.payload === question.correctOption
            ? state.points + question.points
            : state.points,
      };
    case "nextQuestion":
      return { ...state, index: state.index + 1, answer: null };
    case "GameFinished":
      return {
        ...state,
        status: "finished",
        highScore:
          state.points > state.highScore ? state.points : state.highScore,
      };
    case "restart":
      return {
        ...state,
        status: "ready",
        index: 0,
        answer: null,
        points: 0,
        timeRemaining: null,
      };
    case "tick":
      return {
        ...state,
        timeRemaining: state.timeRemaining - 1,
        status: state.timeRemaining <= 0 ? "finished" : state.status,
      };
    default:
      throw new Error("Action is unknown");
  }
}

const initialState = {
  questions: [],
  // 'loading' 'error' 'ready' 'active' 'finish'
  status: "loading",
  index: 0,
  answer: null,
  points: 0,
  highScore: 0,
  timeRemaining: null,
};
export default function App() {
  const [
    { questions, status, index, answer, points, highScore, timeRemaining },
    dispatch,
  ] = useReducer(reducer, initialState);
  const NumQuestions = questions.length;
  let totalPoints = questions.reduce((prev, cur) => prev + cur.points, 0);
  // for (let i = 0; i < NumQuestions; i++) {
  //   totalPoints = totalPoints + Number(questions.at(i).points);
  // }
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("http://localhost:8000/questions");
        const data = await res.json();
        dispatch({ type: "dataRecived", data });
        console.log(data);
      } catch (error) {
        console.error("Error fetching data:", error);
        dispatch({ type: "dataFailed" });
      } finally {
      }
    }

    fetchData();
  }, []);
  return (
    <div className="app">
      <Header />
      <Main>
        {status === "loading" && <Loader />}
        {status === "error" && <Error />}
        {status === "ready" && (
          <StartScreen NumQuestions={NumQuestions} dispatch={dispatch} />
        )}
        {status === "active" && (
          <>
            <Progress
              i={index}
              NumQuestions={NumQuestions}
              points={points}
              totalPoints={totalPoints}
              answer={answer}
            />
            <Question
              questions={questions[index]}
              dispatch={dispatch}
              answer={answer}
            />
            <footer>
              <Timer dispatch={dispatch} timeRemaining={timeRemaining} />
              <NextButton
                dispatch={dispatch}
                answer={answer}
                index={index}
                NumQuestions={NumQuestions}
              />
            </footer>
          </>
        )}
        {status === "finished" && (
          <>
            <Finished
              totalPoints={totalPoints}
              points={points}
              highScore={highScore}
            />
            <ReStartButton dispatch={dispatch} />
          </>
        )}
      </Main>
    </div>
  );
}
