import React, { useEffect, useState } from 'react'
import { TodoInput } from './TodoInput'
import { getTodo } from '../api';
import type { Todo } from '../constant';
import { TodoItem } from './TodoItem'

export const TodoApp = () => {
  //The data comes todo[]
  const [todo,setTodo] = useState<Todo[]>([]);
  const [change,setChange] = useState<boolean>(false)

  //already existing data in out api we use to return This useEffect
  useEffect(() => {
    getTodo().then((res : Todo[]) => {
      setTodo(res);
    }).catch((error) => {
      console.log(error)
    })
  },[change]);


  //handleChange for toggle
  
  const handleChange = () => {
    setChange((prev) => !prev);
  }


  return (
    <div>
      <h2>Todo App</h2>
      <TodoInput/>
      {todo.map((element : Todo) => {
        return <TodoItem key={element.id} {...element} handleChange = {handleChange}/>
      })}
    </div>
  )
}
