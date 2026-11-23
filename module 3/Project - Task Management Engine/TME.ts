interface Task {
  id: number;
  title: string;
  description?: string;
  priority: "high" | "medium" | "low";
  completed: boolean;
}

const tasks: Task[] = [
  {
    id: 1,
    title: "Learn TypeScript",
    priority: "high",
    completed: false,
  },
  {
    id: 2,
    title: "Build a portfolio",
    priority: "medium",
    completed: true
  },
  {
    id: 3,
    title: "Study generics",
    priority: "high",
    completed: false
  }
];

function createTask(task: Task): Task {
  tasks.push(task);
  return task;
}

function completeTask(id: number): void {
  const completedTask = tasks.find((task) => id === task.id);
  if (completedTask) {
    completedTask.completed = true;
  }
}

function findTask(id: number): Task | undefined {
  return tasks.find((task) => id === task.id);
}

function filterTasks<Type>(arr: Type[], callback: (arg: Type) => Boolean): Type[] {
  return arr.filter(callback);
}

function getTaskSummary(): { total: number, completed: number, pending: number } {
  const tasksSummary = {total: tasks.length, completed: 0, pending: 0}; 
  tasks.forEach((task) => {
    if(task.completed) {
      tasksSummary.completed += 1;
    } else {
      tasksSummary.pending += 1;
    }
  });
  return tasksSummary;
}

console.log(getTaskSummary());