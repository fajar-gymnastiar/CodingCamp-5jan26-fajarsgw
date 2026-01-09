const inputTodo = document.getElementById('inputTodo');
const dateTodo = document.getElementById('dateTodo');
const btnAdd = document.getElementById('btnAdd');
const todoList = document.getElementById('todoList');
const filterTodo = document.getElementById('filterTodo');
const btnDeleteAll = document.getElementById('deleteAll');

let todos = [];

// Fungsi tambah Todo
btnAdd.addEventListener('click', () => {
    const task = inputTodo.value.trim();
    const date = dateTodo.value;

    // Validasi Input
    if (task === "" || date === "") {
        alert("Harap isi to-do dan tanggal!");
        return;
    }
    if (task.length > 100) {
        alert("Maksimal 100 karakter!");
        return;
    }

    const newTodo = {
        id: Date.now(),
        task: task,
        date: date,
        completed: false
    };

    todos.push(newTodo);
    inputTodo.value = "";
    dateTodo.value = "";
    renderTodos();
});

//fungsi ubah format tanggal (yyyy-mm-dd ke dd/mm/yyyy)
function formatDate(dateStr) {
    const [year, month, day] = dateStr.split('-');
    return `${day}/${month}/${year}`;
}

// Fungsi render
function renderTodos(filterType = 'all') {
    todoList.innerHTML = '';
    
    let filteredTodos = [...todos];

    // Logika Filter & Sorting
    if (filterType === 'completed') filteredTodos = todos.filter(t => t.completed);
    if (filterType === 'uncompleted') filteredTodos = todos.filter(t => !t.completed);
    if (filterType === 'alphabet') filteredTodos.sort((a, b) => a.task.localeCompare(b.task));
    if (filterType === 'date') filteredTodos.sort((a, b) => new Date(a.date) - new Date(b.date));

    filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `flex justify-between items-center p-3 border rounded shadow-sm ${todo.completed ? 'bg-green-200' : 'bg-gray-100'}`;
        
        li.innerHTML = `
            <div class="flex flex-col">
                <span class="font-semibold ${todo.completed ? 'completed-text' : ''}">${todo.task}</span>
                <span class="text-xs text-gray-700">Due date: ${formatDate(todo.date)}</span>
            </div>
            <div class="flex gap-2">
                <button onclick="toggleComplete(${todo.id})" class="border p-2 rounded text-green-500 hover:text-green-700 font-bold">Selesai</button>
                <button onclick="deleteTodo(${todo.id})" class="border p-2 rounded text-red-500 hover:text-red-700 font-bold">Hapus</button>
            </div>
        `;
        todoList.appendChild(li);
    });
}

// Fitur Toggle Selesai
function toggleComplete(id) {
    todos = todos.map(todo => todo.id === id ? {...todo, completed: !todo.completed} : todo);
    renderTodos(filterTodo.value);
}

// Fitur Hapus Satu
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    renderTodos(filterTodo.value);
}

// Fitur Filter Event
filterTodo.addEventListener('change', (e) => {
    renderTodos(e.target.value);
});

// Fitur Hapus Semua dengan Konfirmasi
btnDeleteAll.addEventListener('click', () => {
    if (todos.length === 0) return alert("List sudah kosong.");
    
    const yakin = confirm("Apakah Anda yakin ingin menghapus semua daftar tugas?");
    if (yakin) {
        todos = [];
        renderTodos();
    }
});