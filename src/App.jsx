import { useState } from "react"
import Addtodo from "./components/Addtodo"
import Todoitems from "./components/Todoitems";

import {TodoContext} from './store/Todocontext'

function App() {
    const [todoItems,setTodoItems]=useState([])

    const addItem=(itemName,dueDate)=>{
      const newTodo=[...todoItems,{
        name:itemName,dueDate:dueDate
      }]

      setTodoItems(newTodo)
    }
    const deleteItem=(todoItemName)=>{
      const newTodo=todoItems.filter(item=>item.name !== todoItemName)
      setTodoItems(newTodo)
    }

  return (
    <TodoContext.Provider value={{
      todoItems,addItem,deleteItem
      }}>
    <div>
     <Addtodo />
      <Todoitems  />
    </div>
    </TodoContext.Provider>
  )
}

export default App
