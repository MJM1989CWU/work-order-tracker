const form = document.querySelector('form');
const list = document.getElementById('orderList');
const counts = document.getElementById('counts');
const submitBtn = form.querySelector('button'); // NEW
const statusFilter = document.getElementById('statusFilter');
const searchBox = document.getElementById('search');

let orders = JSON.parse(localStorage.getItem('orders')) || [];
let editingOrder = null; // NEW: which order we're editing (none yet)

function saveOrders() {
    localStorage.setItem('orders', JSON.stringify(orders));
}

function updateCounts() {
    const open = orders.filter(function (o) { return o.status === 'Open'; }).length;
    const progress = orders.filter(function (o) { return o.status === 'In Progress'; }).length;
    const done = orders.filter(function (o) { return o.status === 'Done'; }).length;
    counts.textContent = 'Open: ' + open + ' | In Progress: ' + progress + ' | Done: ' + done;
}

function showStatus(button, status) {
    button.textContent = status;
    if (status === 'Open') {
        button.className = 'status-btn open';
    } else if (status === 'In Progress') {
        button.className = 'status-btn in-progress';
    } else {
        button.className = 'status-btn done';
    }
}

function renderOrder(order) {
    const item = document.createElement('li');

    const info = document.createElement('div');
    info.className = 'info';

    const summary = document.createElement('div');
    summary.textContent = order.title + ' | ' + order.location + ' | ' + order.priority + ' | Due ' + order.due;

    const desc = document.createElement('div');
    desc.className = 'desc';
    desc.textContent = order.description || '';

    info.appendChild(summary);
    info.appendChild(desc);
    item.appendChild(info);

    const statusBtn = document.createElement('button');
    showStatus(statusBtn, order.status);

    statusBtn.addEventListener('click', function () {
        if (order.status === 'Open') {
            order.status = 'In Progress';
        } else if (order.status === 'In Progress') {
            order.status = 'Done';
        } else {
            order.status = 'Open';
        }
        showStatus(statusBtn, order.status);
        saveOrders();
        updateCounts();
    });

    // NEW: edit button
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'edit-btn';

    editBtn.addEventListener('click', function () {
        form.elements.title.value = order.title;
        form.elements.description.value = order.description || '';
        form.elements.location.value = order.location;
        form.elements.priority.value = order.priority;
        form.elements.due.value = order.due;
        editingOrder = order;
        submitBtn.textContent = 'Save changes';
        window.scrollTo(0, 0);
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';

    deleteBtn.addEventListener('click', function () {
        if (confirm('Delete this work order?')) {
            orders = orders.filter(function (o) {
                return o !== order;
            });
            saveOrders();
            item.remove();
            updateCounts();
        }
    });

    const buttons = document.createElement('div');
    buttons.appendChild(statusBtn);
    buttons.appendChild(editBtn); // NEW
    buttons.appendChild(deleteBtn);
    item.appendChild(buttons);

    list.appendChild(item);
}

// NEW: wipe the list and redraw every order
function renderAll() {
    list.innerHTML = '';
    const term = searchBox.value.toLowerCase();
    for (const order of orders) {
        const statusMatch = statusFilter.value === 'All' || order.status === statusFilter.value;
        const searchMatch = order.title.toLowerCase().includes(term);
        if (statusMatch && searchMatch) {
            renderOrder(order);
        }
    }
    updateCounts();
}
statusFilter.addEventListener('change', renderAll);
searchBox.addEventListener('input', renderAll);

renderAll();

form.addEventListener('submit', function (event) {
    event.preventDefault(); // stop the page from reloading

    if (editingOrder) {
        // update the existing order
        editingOrder.title = form.elements.title.value;
        editingOrder.description = form.elements.description.value;
        editingOrder.location = form.elements.location.value;
        editingOrder.priority = form.elements.priority.value;
        editingOrder.due = form.elements.due.value;
        editingOrder = null;
        submitBtn.textContent = 'Create work order';
    } else {
        const order = {
            title: form.elements.title.value,
            description: form.elements.description.value,
            location: form.elements.location.value,
            priority: form.elements.priority.value,
            due: form.elements.due.value,
            status: 'Open'
        };
        orders.push(order);
    }

    saveOrders();
    renderAll();
    form.reset(); // clear the boxes for the next order
});