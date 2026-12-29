let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let schedule = JSON.parse(localStorage.getItem("schedule")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function saveSchedule() {
    localStorage.setItem("schedule", JSON.stringify(schedule));
}

function updateDashboard() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    const percentage = total === 0 ? 0 :
        Math.round((completed / total) * 100);

    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;

    const weekly = tasks.filter(task =>
        task.completedAt && task.completedAt >= sevenDaysAgo
    ).length;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;
    document.getElementById("progress").textContent = percentage + "%";
    document.getElementById("weeklyCompleted").textContent = weekly;
    
    const subjects = ["Maths", "Science", "English", "SST", "Hindi", "Other"];

const performance = document.getElementById("subjectPerformance");
performance.innerHTML = "";

subjects.forEach(function(subject) {
    const completedSubject = tasks.filter(task =>
        task.subject === subject && task.completed
    ).length;

    const totalSubject = tasks.filter(task =>
        task.subject === subject
    ).length;

    const item = document.createElement("p");

    item.textContent = subject + ": " +
        completedSubject + " completed out of " + totalSubject;

    performance.appendChild(item);
});
}

function showTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    const searchText = document.getElementById("searchTask").value.toLowerCase();
const subjectFilter = document.getElementById("filterSubject").value;
const statusFilter = document.getElementById("filterStatus").value;
    tasks.forEach(function(task, index) {
        if (
    !task.text.toLowerCase().includes(searchText) ||
    (subjectFilter !== "All" && task.subject !== subjectFilter) ||
    (statusFilter === "Completed" && !task.completed) ||
    (statusFilter === "Pending" && task.completed)
) {
    return;
}
        const item = document.createElement("li");
        const taskText = document.createElement("span");

        taskText.textContent =
            (task.subject || "Other") + " - " + task.text;

        if (task.completed) {
            taskText.style.textDecoration = "line-through";
        }

        taskText.onclick = function() {
            tasks[index].completed = !tasks[index].completed;
            tasks[index].completedAt =
                tasks[index].completed ? Date.now() : null;

            saveTasks();
            showTasks();
        };

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "🗑️ Delete";

        deleteButton.onclick = function() {
            tasks.splice(index, 1);
            saveTasks();
            showTasks();
        };

        item.appendChild(taskText);
        item.appendChild(deleteButton);
        taskList.appendChild(item);
    });

    updateDashboard();
}

function addTask() {
    const input = document.getElementById("taskInput");
    const subject = document.getElementById("subjectInput").value;
    const task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: task,
        subject: subject,
        completed: false
    });

    saveTasks();
    showTasks();
    input.value = "";
}

function showSchedule() {
    const list = document.getElementById("timetableList");
    list.innerHTML = "";

    schedule.forEach(function(entry, index) {
        const item = document.createElement("li");
        item.textContent = entry.time + " - " +
            entry.subject + " - " + entry.activity;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "🗑️ Delete";

        deleteButton.onclick = function() {
            schedule.splice(index, 1);
            saveSchedule();
            showSchedule();
        };

        item.appendChild(deleteButton);
        list.appendChild(item);
    });
}

function addSchedule() {
    const time = document.getElementById("studyTime").value;
    const subject = document.getElementById("timetableSubject").value;
    const activity = document.getElementById("studyActivity").value.trim();

    if (time === "" || activity === "") {
        alert("Please enter the time and study activity!");
        return;
    }

    schedule.push({
        time: time,
        subject: subject,
        activity: activity
    });

    saveSchedule();
    showSchedule();

    document.getElementById("studyTime").value = "";
    document.getElementById("studyActivity").value = "";
}

showTasks();
showSchedule();
function loadProfile() {
    const profile = JSON.parse(
        localStorage.getItem("studentProfile")
    );

    if (profile) {
        document.getElementById("studentName").value = profile.name;
        document.getElementById("studentClass").value = profile.studentClass;
        document.getElementById("schoolName").value = profile.school;

        document.getElementById("welcomeMessage").textContent =
            "Welcome, " + profile.name + "! 👋";
    }
}

function saveDailyGoal() {
    const goal = Number(document.getElementById("dailyGoal").value);

    if (goal < 1 || !Number.isInteger(goal)) {
        alert("Please enter a valid goal!");
        return;
    }

    localStorage.setItem("dailyGoal", goal);
    updateGoalProgress();
    alert("Daily goal saved!");
}

function updateGoalProgress() {
    const goal = Number(localStorage.getItem("dailyGoal")) || 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const completedToday = tasks.filter(task =>
        task.completed &&
        task.completedAt &&
        task.completedAt >= today.getTime()
    ).length;

    document.getElementById("dailyGoal").value = goal;
    document.getElementById("goalProgress").textContent =
        completedToday + " / " + goal;
}
function saveExamDate() {
    const date = document.getElementById("examDate").value;

    if (date === "") {
        alert("Please select your exam date!");
        return;
    }

    localStorage.setItem("examDate", date);
    updateExamCountdown();
}

function updateExamCountdown() {
    const date = localStorage.getItem("examDate");
    const countdown = document.getElementById("countdown");

    document.getElementById("examDate").value = date || "";

    if (!date) {
        countdown.textContent = "No exam date set";
        return;
    }

    const exam = new Date(date + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const days = Math.ceil((exam - today) / 86400000);

    if (days > 0) {
        countdown.textContent = days + " days remaining!";
    } else if (days === 0) {
        countdown.textContent = "Your exam is today!";
    } else {
        countdown.textContent = "Exam date has passed.";
    }
}
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    const button = document.getElementById("darkModeButton");

    if (document.body.classList.contains("dark-mode")) {
        button.textContent = "☀️ Light Mode";
        localStorage.setItem("darkMode", "enabled");
    } else {
        button.textContent = "🌙 Dark Mode";
        localStorage.setItem("darkMode", "disabled");
    }
}

function loadDarkMode() {
    if (localStorage.getItem("darkMode") === "enabled") {
        document.body.classList.add("dark-mode");
        document.getElementById("darkModeButton").textContent =
            "☀️ Light Mode";
    }
}
showTasks();
showSchedule();
loadProfile();
loadDarkMode();
updateExamCountdown();
function saveProfile() {
    const name = document.getElementById("studentName").value.trim();
    const studentClass = document.getElementById("studentClass").value.trim();
    const school = document.getElementById("schoolName").value.trim();

    if (name === "") {
        alert("Please enter your name!");
        return;
    }

    localStorage.setItem("studentProfile", JSON.stringify({
        name: name,
        studentClass: studentClass,
        school: school
    }));

    document.getElementById("welcomeMessage").textContent =
        "Welcome, " + name + "! 👋";

    alert("Profile saved successfully!");
}