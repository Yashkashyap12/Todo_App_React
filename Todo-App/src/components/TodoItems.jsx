import React from "react";
import { BsCheckCircle } from "react-icons/bs";
import { MdDeleteForever } from "react-icons/md";
import { FiEdit } from "react-icons/fi";

const TodoItems = ({ text, id, isComplete, DeleteTodo, toggle, onEdit }) => {
  return (
    <div className="flex items-center my-3 gap-2">
      <div
        onClick={() => toggle(id)}
        className="flex flex-1 items-center cursor-pointer"
      >
        {isComplete ? (
          <BsCheckCircle className="text-red-800 w-6 h-6 mt-1" />
        ) : (
          <BsCheckCircle className="text-green-500 hover:text-green-300 w-6 h-6 mt-1" />
        )}
        <p
          className={`text-stone-800 ml-2 text-xl ${
            isComplete ? "line-through text-gray-400" : ""
          }`}
        >
          {text}
        </p>
      </div>
      <FiEdit
        onClick={onEdit}
        className="text-yellow-500 hover:text-yellow-300 cursor-pointer w-6 h-6"
      />
      <MdDeleteForever
        onClick={() => {
          DeleteTodo(id);
        }}
        className="text-red-600 hover:text-red-400 w-6 h-6 cursor-pointer"
      />
    </div>
  );
};

export default TodoItems;
