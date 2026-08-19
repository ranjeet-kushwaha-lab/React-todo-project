import { useEffect, useState } from "react";
import "./Todo.css";
import { TodoForm } from "./TodoForm";
import { TodoList } from "./TodoList";
import { TodoDate } from "./TodoDate";
import { getLocalStorageTodoData, setLocalStorageTodoData } from "./TodoLocalStorage";


export const Todo = () => {
    const [task, setTask] = useState(() => getLocalStorageTodoData());

    //todo handleFormSubmit function.
    const handleFormSubmit = (inputValue) => {
        const { id, content, checked } = inputValue;
        if (!content) return;

        // if (task.includes(inputValue)) return;
        const ifTodoContentMatched = task.find(
            (curTask) => curTask.content == content)

        if (ifTodoContentMatched) return;
        setTask((prevTask) => [...prevTask, { id, content, checked }]);
    };

    // todo add data to localStorage.
  setLocalStorageTodoData(task);


    // todo handleDeleteButton function.
    const handleDeleteButton = (value) => {
        console.log(value);
        const updatedTask = task.filter((curTask) => curTask.content !== value);
        setTask(updatedTask)
    }
    //todo handleclearButton function.
    const handleClearButton = () => {
        setTask([]);
    }
    // todo HandleCheckedButton function.
    const HandleCheckedButton = (content) => {
        const updatedTask = task.map((curTask) => {
            if (curTask.content == content) {
                return { ...curTask, checked: !curTask.checked };
            }
            else {
                return curTask;
            }
        });
        setTask(updatedTask)
    };


    return (
        <section className="todo-container">
            <header>
                <h1>Todo List</h1>

                <TodoDate />
            </header>

            < TodoForm onAddTodo={handleFormSubmit} />

            <section className="myUnOrdList">
                <ul>{
                    task.map((curTask) => {
                        return (
                            <TodoList key={curTask.id}
                                data={curTask.content}
                                checked={curTask.checked}
                                onHandleDeleteButton={handleDeleteButton}
                                onHandleCheckedButton={HandleCheckedButton}
                            />
                        );
                    })
                }</ul>
            </section>
            <section className="clear-container">
                <button className="clear-btn" onClick={handleClearButton}>Clear all</button>
            </section>
        </section>
    );
};