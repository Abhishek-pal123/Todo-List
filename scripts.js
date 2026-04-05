const input = document.getElementById('input');
const btn = document.getElementById('btn');
const itemsStore = document.getElementById('items_store');

btn.addEventListener('click', () => {
    const task = input.value.trim();

    if (task === "") {
        return;
    }

    const div = document.createElement('div');
    div.classList.add('todo-item');
    
    div.innerHTML = `
        <span>${task}</span>
        <button onclick="this.parentElement.remove()" style="background:#ff4d4d; color:white; border:none; border-radius:4px; cursor:pointer; padding:5px 10px; font-size:12px;">Delete</button>
    `;

    itemsStore.appendChild(div);
    input.value = "";
});

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        btn.click();
    }
});