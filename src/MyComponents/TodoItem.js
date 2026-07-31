import React from "react";

function TodoItem(props) {
  return (
    <div>
      {props.todos.length === 0
        ? "No Todos to display"
        : props.todos.map((todo) => {
            return (
              <div key={todo.sno}>
                <h4>{todo.title}</h4>
                <p>{todo.desc}</p>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => props.onDelete(todo)}
                >
                  Delete
                </button>
                <hr />
              </div>
            );
          })}
    </div>
  );
}

export default TodoItem;
