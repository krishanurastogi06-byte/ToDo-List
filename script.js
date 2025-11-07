// ========================
// 🔐 LOGIN LOGIC
// ========================
document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("loginForm");
    const storedUser = JSON.parse(localStorage.getItem("todoUser")) || {
        username: "user",
        password: "1234"
    };

    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const username = document.getElementById("username").value.trim();
            const password = document.getElementById("password").value.trim();

            if (username === storedUser.username && password === storedUser.password) {
                localStorage.setItem("loggedIn", "true");
                window.location.href = "index.html";
            } else {
                alert("Invalid username or password!");
            }
        });
    }

    // ========================
    // 🏠 MAIN TODO PAGE LOGIC
    // ========================
    if (document.body.classList.contains("todo-body")) {
        const loggedIn = localStorage.getItem("loggedIn");

        // Redirect if not logged in
        if (!loggedIn) {
            window.location.href = "login.html";
            return;
        }

        // Elements
        const taskForm = document.getElementById("taskForm");
        const activeTasks = document.getElementById("activeTasks");
        const completedTasks = document.getElementById("completedTasks");
        const profileBtn = document.getElementById("profileBtn");
        const profileSection = document.getElementById("profileSection");
        const saveProfile = document.getElementById("saveProfile");
        const logoutBtn = document.getElementById("logoutBtn");

        // Load tasks
        let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

        // Render tasks
        function renderTasks() {
            activeTasks.innerHTML = "";
            completedTasks.innerHTML = "";

            tasks.forEach((task, index) => {
                const card = document.createElement("div");
                card.classList.add("task-card");
                if (task.completed) card.classList.add("completed");

                card.innerHTML = `
                    <h3 class="task-title">${task.title}</h3>
                    <p class="task-time">🕒 ${task.time}</p>
                    <p class="task-desc">${task.description}</p>
                `;

                card.addEventListener("click", () => toggleTask(index));

                if (task.completed) {
                    completedTasks.appendChild(card);
                } else {
                    activeTasks.appendChild(card);
                }
            });

            localStorage.setItem("tasks", JSON.stringify(tasks));
        }

        // Add new task
        taskForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const title = document.getElementById("taskTitle").value.trim();
            const time = document.getElementById("taskTime").value.trim();
            const desc = document.getElementById("taskDesc").value.trim();

            if (title && time && desc) {
                tasks.push({
                    title,
                    time,
                    description: desc,
                    completed: false
                });
                renderTasks();
                taskForm.reset();
            }
        });

        // Toggle task completion
        function toggleTask(index) {
            tasks[index].completed = !tasks[index].completed;
            renderTasks();
        }

        // Profile button toggle
        profileBtn.addEventListener("click", () => {
            profileSection.classList.toggle("hidden");
        });

        // Save new username/password
        saveProfile.addEventListener("click", () => {
            const newUsername = document.getElementById("newUsername").value.trim();
            const newPassword = document.getElementById("newPassword").value.trim();

            if (newUsername) storedUser.username = newUsername;
            if (newPassword) storedUser.password = newPassword;

            localStorage.setItem("todoUser", JSON.stringify(storedUser));
            alert("Profile updated successfully!");
            document.getElementById("newUsername").value = "";
            document.getElementById("newPassword").value = "";
        });

        // Logout
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("loggedIn");
            window.location.href = "login.html";
        });

        renderTasks();
    }
});
