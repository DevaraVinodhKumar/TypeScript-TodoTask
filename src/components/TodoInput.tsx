import React, { useState } from 'react'
import { addTodo } from '../api';
import type { Todo } from '../constant';

export const TodoInput = () => {
  const [title,setTitle] = useState<string>("");
  
  
  //function for changing inputValue
  const handleChange = (event : React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value)
  }
  
  //This form submit function handle form data
  const handleSubmit = (event : React.FormEvent<HTMLFormElement> ) => {
    event.preventDefault();
    const newTodo : Todo = {
        task :title,
        status : false,
    }
    addTodo(newTodo);
    setTitle("");
  };

  

  return (
    <div>
        <form action="" onSubmit={handleSubmit}>
        <input type="text" placeholder='Add Todo' onChange={handleChange}/>
        <button type='submit'>Add</button>
       </form>
    </div>
  )
}
