const form = document.querySelector('form');
const list = document.getElementById('orderList');

form.addEventListener('submit', function (event) {
  event.preventDefault(); // stop the page from reloading

  const title = form.elements.title.value;
  const location = form.elements.location.value;
  const priority = form.elements.priority.value;
  const due = form.elements.due.value;

  const item = document.createElement('li');
  item.textContent = title + ' | ' + location + ' | ' + priority + ' | Due ' + due;
  const statusBtn = document.createElement('button');

  statusBtn.textContent = 'Open';

  statusBtn.className = 'status-btn open';

  statusBtn.addEventListener('click', function () {
  if (statusBtn.textContent === 'Open') {
    statusBtn.textContent = 'In Progress';
    statusBtn.className = 'status-btn in-progress';
  } else if (statusBtn.textContent === 'In Progress') {
    statusBtn.textContent = 'Done';
    statusBtn.className = 'status-btn done';
  } else {
    statusBtn.textContent = 'Open';
    statusBtn.className = 'status-btn open';
  }
});
  item.appendChild(statusBtn);
  list.appendChild(item);

  form.reset(); // clear the boxes for the next order
});