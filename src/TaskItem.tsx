import { useState } from "react";

interface TaskItemProps {
  title: string;
  priority?: string;
}

export function TaskItem({ title, priority = "Normal" }: TaskItemProps) {
  const [isDone, setIsDone] = useState<boolean>(false);

  return (
    <div>
      <h3>{title}</h3>
      <p>{priority}</p>
      <button onClick={() => setIsDone(!isDone)}>
        {isDone ? "Undo" : "Complete"}
      </button>
    </div>
  );
}