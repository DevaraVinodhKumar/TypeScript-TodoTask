import axios, { type AxiosResponse } from "axios"
import type { Todo } from "./constant"


//This is for clean code to write My api logic here
//when any type is declared don't us them modify to other one like this 


//Post 
export const addTodo = async(newTodo : Todo) =>{
    let res : AxiosResponse<Todo>  = await axios.post("http://localhost:3000/todos",newTodo)
}

//Get 
export const getTodo = async() =>{
    let res : AxiosResponse<Todo[]>  = await axios.get("http://localhost:3000/todos");
    return res.data;
}


//Patch
export const toggle = async(status : boolean, id? : number) =>{
    let res : AxiosResponse<Todo[]>  = await axios.patch(`http://localhost:3000/todos${id}`,{status : !status});
    return res;
}