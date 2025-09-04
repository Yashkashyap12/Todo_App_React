import React, { useEffect, useRef, useState } from 'react'
import { FcTodoList } from "react-icons/fc";
import TodoItems from './TodoItems';

const Todo = () => {
    const [todoList, setTodoList] = useState(() => {
        const savedTodos = localStorage.getItem("todo");
        return savedTodos ? JSON.parse(savedTodos) : [];
    });  // create useState hook for todoLsit storing for multiple data // empty [] get the data from the local storage 

    const [text, setText] = useState("");
    const [isEdit, setIsEdit] = useState("");
    const [editData, setEditData] = useState({});
    function onEdit(data) {
        setIsEdit(true);
        setEditData(data);
        setText(data?.text);
    }



    const Add = () => {

        if (text == "") {
            return null;
        }

        const newTodo = {
            id: Date.now(),
            text: text,
            isComplete: false
        }
        setTodoList((prev) => [...prev, newTodo]); // ...is spread operator
        setText('');
        // clear input field code 
    }

    const onUpdate = () => {
        // console.log('editData', editData)
        if (text == "") {
            return null;
        }
        // console.log("text", text)
        setTodoList((prev) => prev?.map((x) => {
            if (x.id == editData?.id) {
                x.text = text;
                return {
                    ...x,
                    text: text,
                }
            }
            return x;
        }));

        setIsEdit(false);
        setEditData({});
        setText('');
    }


    const DeleteTodo = (id) => {
        setTodoList((prevTodos) => {
            return prevTodos.filter((todo) => todo.id !== id);
        });
    };

    const toggle = (id) => {
        setTodoList((prvTodos) => {
            return prvTodos.map((todo) => {
                if (todo.id === id) {
                    return { ...todo, isComplete: !todo.isComplete }
                }
                return todo;
            })
        })
    }

    useEffect(() => { // useEffect hook allows you to perform side effects in your components(it is used for directly updating the DOM) useEffect runs on every render
        localStorage.setItem("todo", JSON.stringify(todoList)); // it is saved on browser local storage
    }, [todoList])

    return (
        <div className='bg-white place-self-center w-11/12 max-w-md flex flex-col p-7 min-h-[550px] rounded-xl'>
            <div className="flex items-center mt-7 gap-2">
                <FcTodoList className='w-10 h-10' />
                <h1 className='text-black text-3xl font-semibold'>To-Do List</h1>
            </div>
            <div className='flex items-center my-7 bg-gray-300 rounded-full'>
                <input value={text} onChange={(e) => setText(e.target.value)} className='bg-transparent border-0 outline-none flex-1 h-14 pl-6 pr-2 placeholder:text-slate-600 text-black' type="text" placeholder='Add your Task' />
                {isEdit ? <button onClick={onUpdate} className='border-none rounded-full bg-blue-700 hover:bg-blue-600 w-32 h-14 text-white text-lg font-medium cursor-pointer'>Update +</button> : <button onClick={Add} className='border-none rounded-full bg-blue-700 hover:bg-blue-600 w-32 h-14 text-white text-lg font-medium cursor-pointer'>Add +</button>}
            </div>
            <div>
                {todoList.map((item, index) => {
                    return <TodoItems key={index} text={item.text} id={item.id} isComplete={item.isComplete} DeleteTodo={DeleteTodo} toggle={toggle} onEdit={() => onEdit(item)} /> // toggle,isComplete is all are props
                })}
            </div>
            <div>

            </div>
        </div>
    )
}

export default Todo