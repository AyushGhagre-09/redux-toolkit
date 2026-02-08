import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeTodo ,editTodo} from "../features/todo/todoSlice";
import { Trash } from "lucide-react";
import { FilePenLine } from "lucide-react";

const Todo = () => {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  return (
    <>
      <div>Todos</div>
      <ul className="list-none">
        {todos.map((todo) => (
          <li
            className=" w-full  mt-4 flex justify-between items-center bg-zinc-800 px-4 py-2 rounded"
            key={todo.id}
          >
            {editId === todo.id ? (
              <input
                className="bg-gray-700 text-white px-2 py-1 rounded"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
            ) : (
              <div className="text-white">{todo.text}</div>
            )}
            <div className="flex flex-end gap-4">
              {editId === todo.id ? (
                <button
                  className="bg-green-500 py-1 px-4 rounded"
                  onClick={() => {
                    dispatch(editTodo({ id: todo.id, text: editText }));
                    setEditId(null);
                    setEditText("");
                  }}
                >
                  Save
                </button>
              ) : (
                <button
                  className="text-white bg-blue-500 py-1 px-4 rounded"
                  onClick={() => {
                    setEditId(todo.id);
                    setEditText(todo.text);
                  }}
                >
                  <FilePenLine />
                </button>
              )}

              <button
                className="text-white bg-red-500 border-0 py-1 px-4 focus:outline-none hover:bg-red-600 rounded text-md"
                onClick={() => dispatch(removeTodo(todo.id))}
              >
                <Trash />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};

export default Todo;
