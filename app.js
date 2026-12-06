const form = document.querySelector('form');
const list = document.getElementById('orderList');
const counts = document.getElementById('counts');

function updateCounts() {
  const open = document.querySelectorAll('.status-btn.open').length;
  const progress = document.querySelectorAll('.status-btn.in-progress').length;
  const done = document.querySelectorAll('.status-btn.done').length;
  counts.textContent = 'Open: ' + open + ' | In Progress: ' + progress + ' | Done: ' + done;
}

updateCounts();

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
  updateCounts();
});
  item.appendChild(statusBtn);
  list.appendChild(item);
  updateCounts();

  form.reset(); // clear the boxes for the next order
});