import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { axiosTodos, addTodo,setTodo,toggleTodo } from './TodosSlice';

const TodosList = () => {
    const dispatch = useDispatch();
    const { todos, status, error } = useSelector(state => state.todosReducer);
    const [inputValue, setInputValue] = useState('');

    useEffect(() => {
        if (status === 'idle') {
            dispatch(axiosTodos());
        }
    }, [status, dispatch]);

    const handleAdd = () => {
        if (inputValue.trim()) {
            dispatch(addTodo({ title: inputValue }));
            setInputValue('');
        }
    };
    const handleToggle = (id) => {
        dispatch(toggleTodo(id));
    };

    if (status === 'loading') return <div>Loading...</div>;
    if (status === 'failed') return <div>Error: {error}</div>;

    return (
        <div>
            <input
                type="text"
                value={inputValue}
                placeholder="Новая задача"
                onChange={e => setInputValue(e.target.value)}
            />
            <button onClick={handleAdd}>Добавить</button>
            <ul>
                {todos.map(todo => (
                    <li key={todo.id}>
                        {todo.title} {todo.completed ? '✔️' : '❌'}
                        <button onClick={() => handleToggle(todo.id)}
                        >Отметить</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TodosList;
