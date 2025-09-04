import  { useContext, useState } from 'react'
import { TodoContext } from '../store/Todocontext';

function Addtodo() {

  const {addItem}=useContext(TodoContext)
    const [todoName,setTodoName]=useState("");
    const[dueDate,setDueDate]=useState("");

   
    const handleNameChange=(event)=>{
        setTodoName(event.target.value)
    }
    const handleDateChange=(event)=>{
        setDueDate(event.target.value)
    }
    const handleAddButton=()=>{
        addItem(todoName,dueDate)
        setDueDate("")
        setTodoName("")
    }

    
  return (
    <div className='mt-20'>
      <h1 className='text-center font-bold text-3xl'>TODO APP</h1>
    <div className='flex items-center justify-center p-8 gap-10'>
      <input type='text' placeholder='enter todos here' value={todoName} className='border rounded-sm p-1 font-semibold'
      onChange={handleNameChange}/>
  
      <input type='date' placeholder='enter dates' value={dueDate} onChange={handleDateChange}
       className='border rounded-sm p-1 font-semibold'/>

      <button className='border px-3 py-1 rounded-xl bg-green-400' onClick={handleAddButton}>Add</button>
      </div>
    </div>
  )
}

export default Addtodo
