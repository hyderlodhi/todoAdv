var day = document.getElementById('day')
var date = document.getElementById('date')

var todayDate = new Date();
var days = todayDate.getDay()
var dates = todayDate.getDate();
var month = todayDate.getMonth();
var year = todayDate.getFullYear();
var weekDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thrusday', 'Friday', 'Saturday']
var monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

date.innerHTML = `${dates < 10 ? '0' + dates : dates} ${monthNames[month]} ${year}`;
console.log(date, month, year)
day.innerHTML = weekDays[days]
console.log(days)

// Main todo arrays

var toDo = [];
var inProgress = [];
var doneTasks = [];

function updateSerialNumbers(container) {
    const items = container.querySelectorAll('.item');
    items.forEach((it, idx) => {
        const sr = it.querySelector('.sr');
        sr.textContent = `#${idx + 1}`;
    });
}


// opening modal
const modal = document.getElementById('taskModal');
const openBtn = document.getElementById('addTaskBtn'); // e.g. your + button
const saveBtn = document.getElementById('saveTaskBtn');
var taskContainer = document.querySelector('.todo .tasks');

openBtn.addEventListener('click', () => {
    modal.style.display = "flex"
});
saveBtn.addEventListener('click', () => {
    var taskName = document.getElementById('taskInput').value.trim();
    var todoCountElement = document.getElementById('todoCount');
    if (taskName === "") return;
    toDo.push(taskName);
    todoCountElement.innerHTML = toDo.length < 10 ? '0' + toDo.length : toDo.length;


    // for (var i = 1; i < toDo.length; i++) {
    var i = toDo.length;
    var item = document.createElement('div');
    item.classList.add('item');
    item.innerHTML = `<div class="sr">#${i}</div>
                        <div class="taskName">${taskName}</div>
                        <div class="action">
                            <button class="delete" id="delete">
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960"
                                    width="24px" fill="#777">
                                    <path
                                        d="m336-293.85 144-144 144 144L666.15-336l-144-144 144-144L624-666.15l-144 144-144-144L293.85-624l144 144-144 144L336-293.85ZM480.07-100q-78.84 0-148.21-29.92t-120.68-81.21q-51.31-51.29-81.25-120.63Q100-401.1 100-479.93q0-78.84 29.92-148.21t81.21-120.68q51.29-51.31 120.63-81.25Q401.1-860 479.93-860q78.84 0 148.21 29.92t120.68 81.21q51.31 51.29 81.25 120.63Q860-558.9 860-480.07q0 78.84-29.92 148.21t-81.21 120.68q-51.29 51.31-120.63 81.25Q558.9-100 480.07-100Z" />
                                </svg>
                            </button>
                            <button class="checked" id="checked">
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960"
                                    width="24px" fill="#777">
                                    <path
                                        d="m423.23-309.85 268.92-268.92L650-620.92 423.23-394.15l-114-114L267.08-466l156.15 156.15ZM480.07-100q-78.84 0-148.21-29.92t-120.68-81.21q-51.31-51.29-81.25-120.63Q100-401.1 100-479.93q0-78.84 29.92-148.21t81.21-120.68q51.29-51.31 120.63-81.25Q401.1-860 479.93-860q78.84 0 148.21 29.92t120.68 81.21q51.31 51.29 81.25 120.63Q860-558.9 860-480.07q0 78.84-29.92 148.21t-81.21 120.68q-51.29 51.31-120.63 81.25Q558.9-100 480.07-100Z" />
                                </svg>
                            </button>
                        </div>`

    const emptyMsg = taskContainer.querySelector('.empty-msg');
    if (emptyMsg) emptyMsg.remove(); // remove the "No tasks yet" message if it exists

    taskContainer.appendChild(item);
    document.getElementById('taskInput').value = '';
     updateSerialNumbers(taskContainer);



    modal.style.display = "none";

    const checkedBtn = item.querySelector('.checked');
    const deleteBtn = item.querySelector('.delete');

    checkedBtn.addEventListener('click', () => {
        var progressContainer = document.querySelector('.progressContainer');
        var progressTaskCount = document.getElementById('progressTaskCount');

        // progressTaskCount.innerHTML = inProgress.length

        var taskIndex = toDo.indexOf(taskName);


        if (taskIndex !== -1) {
            toDo.splice(taskIndex, 1)
            inProgress.push(taskName);

            progressTaskCount.innerHTML = inProgress.length < 10 ? '0' + inProgress.length : inProgress.length;

            // appending a task in progress
            var i2 = inProgress.length
            var item2 = document.createElement('div');
            item2.classList.add('item');
            item2.innerHTML = `<div class="sr">#${i2}</div>
                        <div class="taskName">${taskName}</div>
                        <div class="action">
                            <button class="delete" id="delete">
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960"
                                    width="24px" fill="#777">
                                    <path
                                        d="m336-293.85 144-144 144 144L666.15-336l-144-144 144-144L624-666.15l-144 144-144-144L293.85-624l144 144-144 144L336-293.85ZM480.07-100q-78.84 0-148.21-29.92t-120.68-81.21q-51.31-51.29-81.25-120.63Q100-401.1 100-479.93q0-78.84 29.92-148.21t81.21-120.68q51.29-51.31 120.63-81.25Q401.1-860 479.93-860q78.84 0 148.21 29.92t120.68 81.21q51.31 51.29 81.25 120.63Q860-558.9 860-480.07q0 78.84-29.92 148.21t-81.21 120.68q-51.29 51.31-120.63 81.25Q558.9-100 480.07-100Z" />
                                </svg>
                            </button>
                            <button class="checked" id="checked">
                                <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960"
                                    width="24px" fill="#777">
                                    <path
                                        d="m423.23-309.85 268.92-268.92L650-620.92 423.23-394.15l-114-114L267.08-466l156.15 156.15ZM480.07-100q-78.84 0-148.21-29.92t-120.68-81.21q-51.31-51.29-81.25-120.63Q100-401.1 100-479.93q0-78.84 29.92-148.21t81.21-120.68q51.29-51.31 120.63-81.25Q401.1-860 479.93-860q78.84 0 148.21 29.92t120.68 81.21q51.31 51.29 81.25 120.63Q860-558.9 860-480.07q0 78.84-29.92 148.21t-81.21 120.68q-51.29 51.31-120.63 81.25Q558.9-100 480.07-100Z" />
                                </svg>
                            </button>
                        </div>`
            progressContainer.appendChild(item2)
            updateSerialNumbers(progressContainer);



            const progressCheckedBtn = item2.querySelector('.checked');
            const progressDeleteBtn = item2.querySelector('.delete');

            // ✅ Move from In Progress → Done
            progressCheckedBtn.addEventListener('click', () => {
                var doneContainer = document.querySelector('.done .tasks');
                var doneTaskCount = document.querySelector('.doneCount');

                var doneIndex = inProgress.indexOf(taskName);
                if (doneIndex !== -1) {
                    inProgress.splice(doneIndex, 1);
                    doneTasks.push(taskName);
                    doneTaskCount.innerHTML = doneTasks.length < 10 ? '0' + doneTasks.length : doneTasks.length;

                    // Create Done Task
                    var i3 = doneTasks.length;
                    var item3 = document.createElement('div');
                    item3.classList.add('item');
                    item3.innerHTML = `
            <div class="sr">#${i3}</div>
            <div class="taskName">${taskName}</div>
            <div class="action">
                <button class="delete" id="delete">
                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960"
                        width="24px" fill="#777">
                        <path
                            d="m336-293.85 144-144 144 144L666.15-336l-144-144 144-144L624-666.15l-144 144-144-144L293.85-624l144 144-144 144L336-293.85ZM480.07-100q-78.84 0-148.21-29.92t-120.68-81.21q-51.31-51.29-81.25-120.63Q100-401.1 100-479.93q0-78.84 29.92-148.21t81.21-120.68q51.29-51.31 120.63-81.25Q401.1-860 479.93-860q78.84 0 148.21 29.92t120.68 81.21q51.31 51.29 81.25 120.63Q860-558.9 860-480.07q0 78.84-29.92 148.21t-81.21 120.68q-51.29 51.31-120.63 81.25Q558.9-100 480.07-100Z" />
                    </svg>
                </button>
            </div>`;
                    doneContainer.appendChild(item3);
                    updateSerialNumbers(doneContainer);

                    // Remove from progress
                    item2.remove();
                    updateSerialNumbers(progressContainer);
                    progressTaskCount.innerHTML = inProgress.length < 10 ? '0' + inProgress.length : inProgress.length;

                    // Delete button inside Done section
                    const doneDeleteBtn = item3.querySelector('.delete');
                    doneDeleteBtn.addEventListener('click', () => {
                        var idx = doneTasks.indexOf(taskName);
                        if (idx !== -1) doneTasks.splice(idx, 1);
                        item3.remove();
                        updateSerialNumbers(doneContainer);
                        doneTaskCount.innerHTML = doneTasks.length < 10 ? '0' + doneTasks.length : doneTasks.length;
                    });
                }
            });

            // 🗑 Delete button inside In Progress
            progressDeleteBtn.addEventListener('click', () => {
                var idx = inProgress.indexOf(taskName);
                if (idx !== -1) inProgress.splice(idx, 1);
                item2.remove();
                updateSerialNumbers(progressContainer);
                progressTaskCount.innerHTML = inProgress.length < 10 ? '0' + inProgress.length : inProgress.length;
            });

            item.remove();
            updateSerialNumbers(taskContainer); // ✅ renumber again

            if (taskContainer.children.length === 0) {
                taskContainer.innerHTML = "<p class='empty-msg'>No tasks yet</p>";
            }

            todoCountElement.innerHTML = toDo.length < 10 ? '0' + toDo.length : toDo.length;

            progressDeleteBtn.addEventListener('click', () => {
                var idx = inProgress.indexOf(taskName);
                if (idx !== -1) inProgress.splice(idx, 1);
                item2.remove();
                updateSerialNumbers(progressContainer);
                progressTaskCount.innerHTML = inProgress.length < 10 ? '0' + inProgress.length : inProgress.length;
            });



            deleteBtn.addEventListener('click', () => {
                var taskIndex = toDo.indexOf(taskName);
                if (taskIndex !== -1) toDo.splice(taskIndex, 1);
                item.remove();
                todoCountElement.innerHTML = toDo.length < 10 ? '0' + toDo.length : toDo.length;
            });

            window.addEventListener('click', (e) => {
                if (e.target === modal) modal.style.display = 'none';
            });


        }
    })
})