import { useEffect, useReducer } from "react";
import Header from "./Header";
import Main from "./Main";
import Error from "./Error";
import Loader from "./Loader";
import StartScreen from "./StartScreen";
import Question from "./Question";
function reducer(state, action) {
  switch (action.type) {
    case "dataRecived":
      return { ...state, questions: action.data, status: "ready" };
    case "dataFailed":
      return { ...state, status: "error" };
    case "gameStart":
      return { ...state, status: "active" };
    default:
      throw new Error("Action is unknown");
  }
}

const initialState = {
  questions: [],
  // 'loading' 'error' 'ready' 'active' 'finish'
  status: "loading",
  index: 0,
};
export default function App() {
  const [{ questions, status, index }, dispatch] = useReducer(
    reducer,
    initialState
  );
  const NumQuestions = questions.length;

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
        {status === "active" && <Question questions={questions[index]} />}
      </Main>
    </div>
  );
}
