import Todo from "../models/todo";
import React, { useState } from "react";

type TodoContextObj = {
    items: Todo[];
    addTodo: (text: string) => void;
    removeTodo: (id: string) => void;
}

export const TodosContext = React.createContext<TodoContextObj>({
    items: [],
    addTodo: () => { },
    removeTodo: (id: string) => { }
});

const TodoContextProvider: React.FC = (props) => {

    const [todos, setTodos] = useState<Todo[]>([]);

    const addTodoHandler = (todoText: string) => {
        const newTodo = new Todo(todoText);

        setTodos((prevTodos) => {
            return prevTodos.concat(newTodo);
        })
    };

    const removeTodoHandler = (todoid: string) => {
        setTodos((prevTodos) => {
            return prevTodos.filter(todo => todo.id !== todoid);
        })
    }

    const contextValue: TodoContextObj = {
        items: todos,
        addTodo: addTodoHandler,
        removeTodo: removeTodoHandler
    };

    return <TodosContext.Provider value={contextValue} >
        {props.children}
    </TodosContext.Provider>
};

export default TodoContextProvider;