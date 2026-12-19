import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

export default function Todolist(){

    const [todos,setNewTodo]=useState([{tasks:"Frist Task",id:uuidv4(),mark:false}]);
    const [newtodo,setTodo]=useState("");


    
    let updateTodoValue=(event)=>{
          setTodo(event.target.value); 
    }

    let Addnewtask=()=>{
         if (!newtodo.trim()) {
            alert("Please enter a task before adding.");
        return;
    }
        setNewTodo(prevTodos=>
                [...prevTodos,{tasks:newtodo,id:uuidv4(),mark:false}]  
        )
        setTodo("");
    };

    let DeleteTodo=(id)=>{
        setNewTodo(detTodo=>detTodo.filter(detTodo =>detTodo.id !==id)
        );
    }

    let ADDDONEMARKAll=()=>{
         setNewTodo(allTodos=>allTodos.map(todo=>(
            {...todo,mark:true,tasks:todo.tasks.toUpperCase()}
        )));
    };
    
    let ADDDONEMARK=(id)=>{+
        setNewTodo(allTodos=> allTodos.map(todoR=>
            todoR.id===id ? {...todoR,mark:!todoR.mark} : todoR
        ))
       
        
    }

return(
    <div className="todo-container">
        <h3>Todo Task Management System</h3>
        <div className="todo-input-group">
            <input type="text" placeholder="Enter Task" value={newtodo} onChange={updateTodoValue} />
            <button onClick={Addnewtask}>Add</button>
        </div>
        <hr />
        <ol type="i" className="todo-list">
            {todos.map(todoinside => (
                <li key={todoinside.id}>
                    <span className={`todo-text ${todoinside.mark ? 'done' : ''}`}>{todoinside.tasks}</span>
                    <div className="todo-actions">
                        <button className="delete" onClick={() => DeleteTodo(todoinside.id)}>Delete</button>
                        <button className="toggle" onClick={() => ADDDONEMARK(todoinside.id)}>Mark</button>
                    </div>
                </li>
            ))}
        </ol>
        <button className="todo-button-all" onClick={ADDDONEMARKAll}>Mark All Done</button>
    </div>
)

}
