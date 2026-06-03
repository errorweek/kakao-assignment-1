// 상태 저장 변수 및 DOM 요소 선택
let todos = [];
let currentDate = new Date();
let currentFilter = 'all';

const dateDisplay = document.getElementById('date-display');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const tabs = document.querySelectorAll('.tab');

// 앱 최초 실행 시 초기화
function init() {
    loadTodos();
    updateDateDisplay();
    renderTodos();
}

// 로컬스토리지에서 기존 데이터 불러오기
function loadTodos() {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
        todos = JSON.parse(savedTodos);
    }
}

// 로컬스토리지에 현재 데이터 덮어쓰기
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// 날짜 객체를 YYYY-MM-DD 문자열 형태로 변환
function formatDate(dateObj) {
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, '0');
    const day = String(dateObj.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// 화면 상단의 날짜 텍스트 갱신
function updateDateDisplay() {
    dateDisplay.textContent = formatDate(currentDate);
}

// 하루 전으로 날짜 이동 후 화면 다시 그리기
prevBtn.addEventListener('click', () => {
    currentDate.setDate(currentDate.getDate() - 1);
    updateDateDisplay();
    renderTodos();
});

// 다음 날로 날짜 이동 후 화면 다시 그리기
nextBtn.addEventListener('click', () => {
    currentDate.setDate(currentDate.getDate() + 1);
    updateDateDisplay();
    renderTodos();
});

// 클릭한 필터 탭 활성화 및 상태 업데이트 후 화면 다시 그리기
tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
        tabs.forEach(t => t.classList.remove('active'));
        e.target.classList.add('active');
        
        currentFilter = e.target.dataset.filter;
        renderTodos();
    });
});

// 입력창의 텍스트로 새로운 할 일 객체를 생성하고 배열에 추가
function addTodo() {
    const text = todoInput.value.trim();
    
    if (text === '') {
        alert('할 일을 입력해주세요!');
        return;
    }

    const newTodo = {
        id: Date.now(),
        text: text,
        isCompleted: false,
        date: formatDate(currentDate)
    };

    todos.push(newTodo);
    saveTodos(); 
    todoInput.value = '';
    renderTodos(); 
}

addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

// 특정 ID의 할 일을 배열에서 제거
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos();
    renderTodos();
}

// 특정 ID의 할 일 완료 상태를 반대로 뒤집기
function toggleTodo(id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, isCompleted: !todo.isCompleted };
        }
        return todo;
    });
    saveTodos();
    renderTodos();
}

// 특정 ID의 할 일 텍스트를 입력받아 내용 수정
function editTodo(id) {
    const todoToEdit = todos.find(todo => todo.id === id);
    const newText = prompt('수정할 내용을 입력하세요:', todoToEdit.text);
    
    if (newText !== null && newText.trim() !== '') {
        todos = todos.map(todo => {
            if (todo.id === id) {
                return { ...todo, text: newText.trim() };
            }
            return todo;
        });
        saveTodos();
        renderTodos();
    }
}

// 현재 날짜와 필터 조건에 맞는 데이터만 추려내서 화면에 리스트 출력
function renderTodos() {
    todoList.innerHTML = ''; 
    const targetDateStr = formatDate(currentDate);

    let filteredTodos = todos.filter(todo => todo.date === targetDateStr);

    if (currentFilter === 'progress') {
        filteredTodos = filteredTodos.filter(todo => !todo.isCompleted);
    } else if (currentFilter === 'done') {
        filteredTodos = filteredTodos.filter(todo => todo.isCompleted);
    }

    filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.isCompleted ? 'done' : ''}`;

        li.innerHTML = `
            <div class="todo-content">
                <input type="checkbox" ${todo.isCompleted ? 'checked' : ''} onchange="toggleTodo(${todo.id})">
                <span class="todo-text">${todo.text}</span>
            </div>
            <div class="btn-group">
                <button class="edit-btn" onclick="editTodo(${todo.id})">수정</button>
                <button class="delete-btn" onclick="deleteTodo(${todo.id})">삭제</button>
            </div>
        `;
        
        todoList.appendChild(li);
    });
}

init();