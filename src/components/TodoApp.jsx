import { useState } from "react";

const TodoApp = () => {
    const [todos, setTodo] = useState([]);
    const [inputValue, setInputValue] = useState("");

    function AddList(){
        if(inputValue === "") return;
        else{
            setTodo([...todos, inputValue]);
            setInputValue("");
        }
    }

    function DeleteList(key){
        setTodo(todos.filter((_, index) =>  index !== key));
    }

    return(
        <div id="todo-list">
            <div id="todo-list-container">
                <form onSubmit={(e => {e.preventDefault(), AddList()})}>
                    <input type="text" placeholder="Type What To Do" id="todo-input" onChange={(e) => setInputValue(e.target.value)} value={inputValue} />
                    {inputValue.length !== 0 && <button type="button" id="todo-btn" onClick={() => AddList()}>Add</button>}
                </form>
                <div id="todo-items-container">
                    <p>{todos.length === 0 ? "No tasks yet" : ""}</p>
                    {todos.map((item, key) => (
                        <div key={key} className="todo-item">
                            <p>{item}</p>
                            <button className="delete-btn" onClick={() => DeleteList(key)}>Delete</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default TodoApp;