import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';
 

export default function Todolist() {
  const [todos, setTodos] = useState([{taska:"sample-task",id:uuidv4()}]);
  const [newTodo, setNewTodo] = useState("");

  const addNewTask = () => {
    setTodos((prevTodos)=>{
    return  [...prevTodos, {taska:newTodo,id:uuidv4() } ]
    }); 
    setNewTodo("");
  }
 
  let updateTodoValue=(event)=>{
    setNewTodo(event.target.value);
  }

 let deleteTodo=(id)=>{
  setTodos((prevTodos)=>prevTodos.filter((prevTodos)=>prevTodos.id !=id));
 }

 let upperCaseAll=()=>{
  setTodos((todos)=> todos.map((todo)=>{
    return {
      ...todo,taska:todo.taska.toUpperCase()
    }
  }))
 };

 let upperCaseOne=(id)=>{
   
  setTodos((todos)=>
    todos.map((todo)=>{
   if(todo.id==id){
     return {
      ...todo,taska:todo.taska.toUpperCase()
    };
  }
    else{
      return todo;
       }
  })
  );
};
 

  return (
    <div>
      <h3>Todo Application</h3>
      <input placeholder="Enter task"  value={newTodo} onChange={updateTodoValue} />
     &nbsp; <button onClick={addNewTask}>Add Task</button>
      <hr />
      <ol type="i">
        {todos.map((todo) =>
           <li key={todo.id}>
           <span>{todo.taska}</span>
           &nbsp;   &nbsp;
           <button onClick={()=>deleteTodo(todo.id)}>delete</button>&nbsp;&nbsp;
         <button onClick={()=>upperCaseOne(todo.id)}>Uppercaseone</button>

           </li>
          )}
          <br />
          <button onClick={upperCaseAll}>Uppercase</button>

   
      </ol>
    </div>
  );
}
