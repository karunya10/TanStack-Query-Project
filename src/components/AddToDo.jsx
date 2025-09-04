import { useState } from "react";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

const createTodo = async (toDoValue) => {
  const response = axios.post("https://jsonplaceholder.typicode.com/todos", {
    method: "POST",
    body: JSON.stringify(toDoValue),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  });

  return response.data;
};

function AddToDo() {
  const [toDoValue, setToDoValue] = useState({
    todo: "",
  });
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutate, isLoading, isError, error } = useMutation({
    mutationFn: createTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
      console.log("Todo added successfully!");
    },
  });

  const handleOnChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;
    setToDoValue({
      ...toDoValue,
      [name]: value,
    });
  };

  if (isLoading) {
    return <span>Loading...</span>;
  }

  if (isError) {
    return <span>Error: {error.message}</span>;
  }
  return (
    <div className="border rounded-xl h-50 flex flex-col justify-evenly">
      <form
        className="flex flex-col "
        onSubmit={(e) => {
          e.preventDefault();
          mutate(toDoValue);
          navigate("/");
        }}
      >
        <input
          type="text"
          name="todo"
          value={toDoValue.todo}
          onChange={handleOnChange}
          className="border  w-[50%] mx-auto my-3"
        />
        <button
          type="submit"
          className=" bg-amber-950 text-amber-50 rounded-sm w-[20%] mx-auto hover:scale-105"
        >
          Add
        </button>
      </form>
    </div>
  );
}

export default AddToDo;
