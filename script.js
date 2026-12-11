
// ===== DAILY PLANNER JAVASCRIPT =====


// 1. GET HTML ELEMENTS

const monthYear = document.getElementById("monthYear");
const calendarDays = document.getElementById("calendarDays");

const prevMonth = document.getElementById("prevMonth");
const nextMonth = document.getElementById("nextMonth");

const selectedDateText = document.getElementById("selectedDate");
const taskList = document.getElementById("taskList");

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");

const taskProgress = document.getElementById("taskProgress");
const dailyQuote = document.getElementById("dailyQuote");


// 2. DATE VARIABLES

const today = new Date();

let currentMonth = new Date(
    today.getFullYear(),
    today.getMonth(),
    1
);

let selectedDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
);


// 3. TASK STORAGE

let tasks = JSON.parse(localStorage.getItem("dailyTasks")) || {};


// Convert date into YYYY-MM-DD format

function getDateKey(date) {

    const year = date.getFullYear();

    const month = String(date.getMonth() + 1).padStart(2, "0");

    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}


// Save tasks in browser storage

function saveTasks() {

    localStorage.setItem("dailyTasks", JSON.stringify(tasks));

}


// 4. GENERATE CALENDAR

function generateCalendar() {

    const year = currentMonth.getFullYear();

    const month = currentMonth.getMonth();

    // Display month and year

    monthYear.textContent = currentMonth.toLocaleDateString(
        "en-US",
        {
            month: "long",
            year: "numeric"
        }
    );

    calendarDays.innerHTML = "";

    // Find first day of month

    const firstDay = new Date(year, month, 1).getDay();

    // Convert Sunday-first to Monday-first

    const startingDay = (firstDay + 6) % 7;

    // Find number of days in month

    const totalDays = new Date(year, month + 1, 0).getDate();


    // Empty spaces before first date

    for (let i = 0; i < startingDay; i++) {

        const empty = document.createElement("div");

        calendarDays.appendChild(empty);

    }


    // Generate all dates

    for (let day = 1; day <= totalDays; day++) {

        const dateButton = document.createElement("button");

        dateButton.textContent = day;

        const thisDate = new Date(year, month, day);

        // Highlight today's date

        if (getDateKey(thisDate) === getDateKey(today)) {

            dateButton.classList.add("today");

        }

        // Highlight selected date

        if (getDateKey(thisDate) === getDateKey(selectedDate)) {

            dateButton.classList.add("selected");

        }
        // Show dot if date has tasks

        const dateKey = getDateKey(thisDate);

        if (tasks[dateKey] && tasks[dateKey].length > 0) {

            dateButton.classList.add("has-tasks");

        }

        // Click to select a date

        dateButton.addEventListener("click", function () {

            selectedDate = thisDate;

            generateCalendar();

            displayTasks();

        });

        calendarDays.appendChild(dateButton);

    }


    // Disable previous month button

    const currentMonthStart = new Date(
        today.getFullYear(),
        today.getMonth(),
        1
    );

    prevMonth.disabled = currentMonth <= currentMonthStart;

}


// 5. MONTH NAVIGATION

prevMonth.addEventListener("click", function () {

    if (currentMonth > new Date(today.getFullYear(), today.getMonth(), 1)) {

        currentMonth.setMonth(currentMonth.getMonth() - 1);

        generateCalendar();

    }

});


nextMonth.addEventListener("click", function () {

    currentMonth.setMonth(currentMonth.getMonth() + 1);

    generateCalendar();

});


// 6. DISPLAY SELECTED DATE'S TASKS

function displayTasks() {

    const dateKey = getDateKey(selectedDate);

    const formattedDate = selectedDate.toLocaleDateString(
        "en-US",
        {
            weekday: "long",
            month: "long",
            day: "numeric"
        }
    );

    selectedDateText.textContent = formattedDate;

    taskList.innerHTML = "";

    const dailyTasks = tasks[dateKey] || [];


    // Display each task

    dailyTasks.forEach(function (task, index) {

        const li = document.createElement("li");

        if (task.completed) {

            li.classList.add("completed");

        }


        // Checkbox

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;


        checkbox.addEventListener("change", function () {

            task.completed = checkbox.checked;

            saveTasks();

            displayTasks();

        });


        // Task text

        const span = document.createElement("span");

        span.textContent = task.text;


        // Delete button

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "🗑";

        deleteButton.classList.add("delete-btn");

        deleteButton.type = "button";


        deleteButton.addEventListener("click", function () {

            dailyTasks.splice(index, 1);

            saveTasks();

            displayTasks();

        });


        li.appendChild(checkbox);

        li.appendChild(span);

        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });


    // Update completed task count

    const completedCount = dailyTasks.filter(
        task => task.completed
    ).length;

    taskProgress.textContent =
        `${completedCount} / ${dailyTasks.length}`;

}


// 7. ADD NEW TASK

taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {

        alert("Please enter a task!");

        return;

    }


    const dateKey = getDateKey(selectedDate);

    // Create array if date has no tasks

    if (!tasks[dateKey]) {

        tasks[dateKey] = [];

    }


    // Add new task

    tasks[dateKey].push({

        text: taskText,

        completed: false

    });


    saveTasks();

    displayTasks();

    taskInput.value = "";

});


// 8. MOTIVATIONAL QUOTES

const quotes = [

    "Plan it ahead, remove stress ♡",

    "A little progress every day adds up ✨",

    "Good hair days start with good sleep ♡",

    "Take it slow, you've got this 🌷",

    "Small steps lead to big dreams ✨",

    "Rest well, work well, feel well ♡"

];


// Display a random quote

function showQuote() {

    const randomIndex = Math.floor(
        Math.random() * quotes.length
    );

    dailyQuote.textContent = quotes[randomIndex];

}


// 9. INITIALIZE PLANNER

generateCalendar();

displayTasks();

showQuote();
