import axios from "axios";
import { asyncTodosActionCreator } from "../store/store";

export const API = {
  getTodos(dispatch) {
    axios
      .get("https://jsonplaceholder.typicode.com/todos?_limit=20")
      .then((res) => dispatch(asyncTodosActionCreator(res.data)));
  },
};
