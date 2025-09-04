import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

const fetchTodos = async () => {
  const response = await axios.get(
    "https://jsonplaceholder.typicode.com/todos?_limit=10"
  );
  if (!response) {
    throw new Error("Network response was not ok");
  }
  return response.data;
};

const updateTodos = async (updatedTodos) => {
  const response = await axios.patch(
    `https://jsonplaceholder.typicode.com/todos/${updatedTodos.id}`,
    {
      method: "PUT",
      body: JSON.stringify(updatedTodos),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    }
  );
  if (!response) {
    throw new Error("Network response was not ok");
  }
  return response.data;
};

function TodoList() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });

  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: updateTodos,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const navigate = useNavigate();
  if (isLoading) {
    return <span>Loading...</span>;
  }

  if (isError) {
    return <span>Error: {error.message}</span>;
  }

  return (
    <div className="flex flex-col border gap-4 my-5 bg-amber-200">
      <button
        onClick={() => navigate("/add")}
        className="border bg-amber-950 text-amber-50 rounded-2xl w-[50%] mx-auto hover:scale-105"
      >
        Add Todo
      </button>
      {data.map((oneData) => {
        return (
          <div key={oneData.id} className="my-2 flex mx-auto gap-1">
            <input
              type="checkbox"
              checked={oneData.completed}
              onChange={() => {
                mutate({ ...oneData, completed: !oneData.completed });
              }}
            />
            <div
              style={{
                textDecoration: oneData.completed ? "line-through" : "none",
              }}
            >
              {oneData.title}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default TodoList;
