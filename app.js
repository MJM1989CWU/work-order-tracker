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
  list.appendChild(item);

  form.reset(); // clear the boxes for the next order
});