import React, { useContext } from 'react'
import { TodoContext } from '../store/Todocontext'

function TodoItem({todoDate,todoName}) {
    const {deleteItem}=useContext(TodoContext)
  return (
    <div>
      <div className='flex items-center justify-center gap-x-35 p-1'>
        <div className=''>{todoName}</div>
        <div className='pl-2'>{todoDate}</div>
        <button onClick={()=>deleteItem(todoName)} className='border p-2 rounded-sm bg-red-500 text-white'>Delete</button>
      </div>
    </div>
  )
}

export default TodoItem
