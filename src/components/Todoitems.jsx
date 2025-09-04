import React, { useContext } from 'react'
import TodoItem from './TodoItem'
import { TodoContext } from '../store/Todocontext'

function Todoitems() {

  const {todoItems}=useContext(TodoContext)
  
  return (
    <div>
      {
        todoItems.map((item,i)=>(
            <TodoItem key={i} todoName={item.name} todoDate={item.dueDate}/>
        ))
      }
    </div>
  )
}

export default Todoitems
