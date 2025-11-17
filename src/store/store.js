// Types
export const ASYNC_TODOS = "async-todos";
export const CHANGE_TEXT = "change";
export const ADD_TODO = "addTodo";
export const REMOVE_TODO = "removeTodo";
export const CHECKED = 'checked'
//State

const initState = {
  todos: [],
  text: "",
};

//dispatch({type:'async-todos', payload: res.data})
// dispatch({type: 'change',payload:event.target.value})

//Reducer
const reducer = (state, action) => {
  switch (action.type) {
    case ASYNC_TODOS:
      return {
        ...state,
        todos: action.payload,
      };
    case CHANGE_TEXT:
      return {
        ...state,
        text: action.payload,
      };

    case ADD_TODO:
      return {
        ...state,
        todos: [
          {
            id: Date.now(),
            title: action.payload,
             completed: false,
          },
          ...state.todos,
        ],
        text: "",
      };

    case REMOVE_TODO: 
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };
    
    case CHECKED: 
    return {
        ...state,
        todos: state.todos.map((todo)=> {
           return  todo.id === action.payload ? {...todo, completed: !todo.completed}:todo
        })
    }
    default:
      state;
  }
};

//ActionCreator
export const asyncTodosActionCreator = (data) => ({type: ASYNC_TODOS, payload: data,});
export const changeTextAC = (text) => ({ type: CHANGE_TEXT, payload: text });
export const addTodoAC = (steteText) => ({type: ADD_TODO, payload: steteText,});
export const removeTodoAC = (id) => ({ type: REMOVE_TODO, payload: id });
export const checkedAC = (id) => ({type: CHECKED, payload: id})

export { initState, reducer };
