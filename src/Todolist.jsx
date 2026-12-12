import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

export default function Todolist(){

    const [todos,setNewTodo]=useState([{tasks:"Frist Task",id:uuidv4()}]);
    const [newtodo,setTodo]=useState("");


    
    let updateTodoValue=(event)=>{
          setTodo(event.target.value); 
    }

    let Addnewtask=()=>{
        setNewTodo(prevTodos=>
                [...prevTodos,{tasks:newtodo,id:uuidv4()}]  
        )
        setTodo("");
    };

    let DeleteTodo=(id)=>{
        setNewTodo(detTodo=>detTodo.filter(detTodo =>detTodo.id !==id)
        );
    }

    let ToUpperCase=()=>{
         setNewTodo(allTodos=>allTodos.map(todo=>({...todo,tasks:todo.tasks.toUpperCase()})));
    };

return(

    <div>

        <h3>Todo Task Management System</h3>
        <input type="text" placeholder="Enter Task" value={newtodo} onChange={updateTodoValue}  />&nbsp; &nbsp;
        <button onClick={Addnewtask}>Add</button>

                <br /><br />
                  <hr />
                  <ol type="i">
                {todos.map(todoinside=> <li key={todoinside.id}>
                                        <span>{todoinside.tasks}</span>
                                         &nbsp; &nbsp;

                                       <button onClick={()=>DeleteTodo(todoinside.id)}>Delete </button>
                                       </li>
                      )}
                  </ol>
                  <button onClick={ToUpperCase}>ToUpperCaseAll</button>


    </div>
)

}
