console.log("Welcome to Student Placement Tracker!");
function updateProgress(skill) {
    const tasks = document.querySelectorAll(
        '.task[data-skill="' + skill + '"]'
    );

    const completed = Array.from(tasks).filter(
        task => task.checked
    ).length;

    const percentage = Math.round(
        (completed / tasks.length) * 100
    );

    document.getElementById(skill + '-progress').textContent =
        percentage + '%';
    document.getElementById(skill + '-bar').value = percentage;
    
}

document.querySelectorAll('.task').forEach(task => {
    task.addEventListener('change', function () {
        updateProgress(this.dataset.skill);
    });
});
