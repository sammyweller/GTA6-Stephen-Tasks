const tasks = document.querySelectorAll('.task');
const button = document.querySelector('.button');

let remainingTasks = [];
let lastTask = null;

function showRandomTask() {
    if (!tasks.length) return;

    // Reset once all tasks have been displayed
    if (remainingTasks.length === 0) {
        remainingTasks = Array.from(tasks);
    }

    // Prevent back-to-back repeats between rounds
    const availableTasks = remainingTasks.length > 1
        ? remainingTasks.filter(task => task !== lastTask)
        : remainingTasks;

    // Select a random task
    const randomIndex = Math.floor(Math.random() * availableTasks.length);
    const selectedTask = availableTasks[randomIndex];

    // Hide all tasks
    tasks.forEach(task => task.classList.remove('active'));

    // Display selected task
    selectedTask.classList.add('active');

    // Remove selected task from the remaining tasks
    remainingTasks = remainingTasks.filter(task => task !== selectedTask);

    lastTask = selectedTask;
}

button.addEventListener('click', showRandomTask);

showRandomTask();