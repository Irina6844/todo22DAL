import React from 'react'
import '../../App.css'
import { checkedAC, removeTodoAC} from '../../store/store'


const Todo = ({todo,dispatch}) => {
  return (
    <div>
      <div className="todo">
            <input type={"checkbox"} checked={todo.completed} onChange={() => dispatch(checkedAC(todo.id))}/>
            <span key={todo.id}>{todo.title}</span>
            <button onClick={() => dispatch(removeTodoAC(todo.id))}>X</button>
          </div>
    </div>
  )
}

export default Todo
