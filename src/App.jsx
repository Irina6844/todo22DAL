import { useEffect, useReducer } from "react";
import "./App.css";
import {  changeTextAC,  initState,  reducer,  addTodoAC,} from "./store/store";
import { API } from "./api/api";
import Todo from "./components/Todo/Todo";


function App() {
  const [state, dispatch] = useReducer(reducer, initState);
  console.log(state);

  useEffect(() => {
    API.getTodos(dispatch);
  }, []);

  return (
    <>
      <input
        placeholder="Write your task"
        className="input"
        value={state.text}
        onChange={(e) => dispatch(changeTextAC(e.target.value))}
      />
      <button onClick={() => dispatch(addTodoAC(state.text))}>ADD</button>
      <div className="parent">
        {
        state.todos.map((todo) => (
          <Todo todo={todo} dispatch={dispatch}/>
      
        ))}
      </div>
    </>
  );
}

export default App;
