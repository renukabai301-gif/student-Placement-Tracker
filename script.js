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
    document.getElementById(skill + '-bar').value = percentage;
    
}

document.querySelectorAll('.task').forEach(task => {
    task.addEventListener('change', function () {
        updateProgress(this.dataset.skill);
    });
});
// Save checkbox progress
document.querySelectorAll('.task').forEach(task => {
    const saved = localStorage.getItem(task.dataset.skill + '-' + task.nextSibling.textContent.trim());

    if (saved === 'true') {
        task.checked = true;
    }

    task.addEventListener('change', function () {
        const key = this.dataset.skill + '-' + this.nextSibling.textContent.trim();
        localStorage.setItem(key, this.checked);
    });
});

// Update progress after loading saved data
['c', 'python', 'java', 'html', 'css'].forEach(skill => {
    updateProgress(skill);
});
