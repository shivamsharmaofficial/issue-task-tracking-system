import { getTasks, createTask } from "../api/taskApi";

class TaskService {
  getAllTasks() {
    return getTasks();
  }

  addTask(task) {
    return createTask(task);
  }
}

export default new TaskService();
