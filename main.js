let todos = JSON.parse(localStorage.getItem('todos')) || []

function saveToLocalStorage() {
  localStorage.setItem('todos', JSON.stringify(todos))}

function formatDateTime(date) {
  const d = new Date(date)
return d.toLocaleString()}

 function renderTodos() {
  const list = document.getElementById('todo-list')
  list.innerHTML = '';

  let completedCount = 0
  todos.forEach((todo, index) => {
    const li = document.createElement('li');
    li.classList.add('todo-item')

    const leftDiv = document.createElement('div')
        leftDiv.classList.add('btn-container')
    const editBtn = document.createElement('button')
      editBtn.innerHTML = '<i class="fas fa-pen"></i>'
    editBtn.onclick = () => editTodo(index)

    const delBtn = document.createElement('button')
       delBtn.innerHTML = '<i class="fas fa-trash"></i>'
    delBtn.onclick = () => deleteTodo(index)
      leftDiv.appendChild(editBtn)
    leftDiv.appendChild(delBtn)

    const middleDiv = document.createElement('div')
    middleDiv.classList.add('middle-content')
    const span = document.createElement('span')
    span.textContent = todo.text

    const timeInfo = document.createElement('div')
        timeInfo.classList.add('timestamp');
    if (todo.updatedAt && todo.updatedAt !== todo.createdAt) {
      timeInfo.textContent = `Tahrir qilingan: ${formatDateTime(todo.updatedAt)}`
    } else {timeInfo.textContent = `Qo‘shilgan: ${formatDateTime(todo.createdAt)}`}

middleDiv.appendChild(span)
middleDiv.appendChild(timeInfo)
    const checkbox = document.createElement('input')
      checkbox.type = 'checkbox';
     checkbox.checked = todo.done || false
     checkbox.classList.add('todo-checkbox')
      checkbox.onchange = () => toggleDone(index)

    if (todo.done) completedCount++;
        li.appendChild(leftDiv)
        li.appendChild(middleDiv)
        li.appendChild(checkbox)
        list.appendChild(li)})

updateProgress(completedCount, todos.length)}

function updateProgress(done, total) {
const percent = total === 0 ? 0 : Math.round((done / total) * 100)
const progressFill = document.getElementById('progress-fill')
progressFill.style.width = percent + '%'
progressFill.textContent = percent + '%'}

function addTodo() {
  const input = document.getElementById('todo-input')
  const value = input.value.trim()
  if (value) {
    const now = new Date().toISOString();
    todos.push({
      text: value,
      createdAt: now,
      updatedAt: now,
      done: false
    });
saveToLocalStorage()
renderTodos()
input.value = ''}}

function deleteTodo(index) {
  todos.splice(index, 1)
saveToLocalStorage()
    renderTodos()
}

function editTodo(index) {
  const newTask = prompt("Yangi vazifa matni:", todos[index].text)
  if (newTask !== null && newTask.trim() !== '') {
    todos[index].text = newTask.trim()
    todos[index].updatedAt = new Date().toISOString()
    saveToLocalStorage()
    renderTodos()
  }}

function toggleDone(index) {
  todos[index].done = !todos[index].done
  saveToLocalStorage()
  renderTodos()}

document.getElementById('add-btn').addEventListener('click', addTodo)
document.getElementById('todo-input').addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    addTodo()}})
    
renderTodos()
