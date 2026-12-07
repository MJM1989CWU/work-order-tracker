const form = document.querySelector('form');
const list = document.getElementById('orderList');
const counts = document.getElementById('counts');

let orders = JSON.parse(localStorage.getItem('orders')) || [];

function saveOrders() {
  localStorage.setItem('orders', JSON.stringify(orders));
}

function updateCounts() {
  const open = document.querySelectorAll('.status-btn.open').length;
  const progress = document.querySelectorAll('.status-btn.in-progress').length;
  const done = document.querySelectorAll('.status-btn.done').length;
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
  item.textContent = order.title + ' | ' + order.location + ' | ' + order.priority + ' | Due ' + order.due;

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

  item.appendChild(statusBtn);
  list.appendChild(item);
}

for (const order of orders) {
  renderOrder(order);
}
updateCounts();

form.addEventListener('submit', function (event) {
  event.preventDefault(); // stop the page from reloading

  const order = {
    title: form.elements.title.value,
    location: form.elements.location.value,
    priority: form.elements.priority.value,
    due: form.elements.due.value,
    status: 'Open'
  };

  orders.push(order);
  saveOrders();
  renderOrder(order);
  updateCounts();

  form.reset(); // clear the boxes for the next order
});