import React from "react";
import TodoItem from "./TodoItem";

function Todos(props) {
  let myStyle = {
    minHeight: "70vh",
    margin: "40px auto",
  };

  return (
    <div className="container" style={myStyle}>
      <h3 className="my-3 text-center">Todos List</h3>
      <TodoItem todos={props.todos} onDelete={props.onDelete} />
    </div>
  );
}

export default Todos;
