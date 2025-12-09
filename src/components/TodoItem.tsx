import React from 'react'
import type { Todo } from '../constant'
import { toggle } from '../api';

//This one way to assign
// type TodoItems = {
//     id? : number,
//     task : string,
//     status : boolean,
//     handleChange: () => void
// }

//This is Second way
interface TodoItems extends Todo {
    handleChange: () => void
}

export const TodoItem = ({id,status,task,handleChange} : TodoItems) => {

  //handle Toggle function Logic here
  const handleToggle = (id : number | undefined) => {
    toggle(status, id).then((res) => {
        // console.log(res);
        handleChange();
    });
  };


  return (
    <div>
        <h4>{task} -- {status ? "Complete" : "Pending"}</h4>
        <button onClick={() => handleToggle(id)}>Toggle</button>
    </div>
  )
}
