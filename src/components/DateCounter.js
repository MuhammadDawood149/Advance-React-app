import { useReducer, useState } from "react";
function countReducer(state, action) {
  if (action.type === "step") {
    return { ...state, step: action.value };
  }
  if (action.type === "decrement") {
    return { ...state, count: state.count - state.step };
  } else if (action.type === "increment") {
    return { ...state, count: state.count + state.step };
  } else if (action.type === "add") {
    return { count: action.value };
  } else if (action.type === "reset") {
    return { ...state, count: 0, step: 1 };
  } else {
    return state;
  }
}
function DateCounter() {
  const [countState, dispatch] = useReducer(countReducer, {
    count: 0,
    step: 1,
  });
  // const [step, setStep] = useState(1);

  const date = new Date("june 21 2027");
  date.setDate(date.getDate() + countState.count);

  const defineStep = function (e) {
    // setStep(Number(e.target.value));
    dispatch({ type: "step", value: Number(e.target.value) });
  };

  return (
    <div className="counter">
      <div>
        <input
          type="range"
          min="0"
          max="10"
          value={countState.step}
          onChange={defineStep}
        />
        <span>{countState.step}</span>
      </div>

      <div>
        <button onClick={() => dispatch({ type: "decrement" })}>-</button>
        <input
          value={countState.count}
          onChange={(e) =>
            dispatch({ type: "add", value: Number(e.target.value) })
          }
        />
        <button onClick={() => dispatch({ type: "increment" })}>+</button>
      </div>

      <p>{date.toDateString()}</p>

      <div>
        <button
          onClick={() => {
            dispatch({ type: "reset" });
            // setStep(1);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
export default DateCounter;
