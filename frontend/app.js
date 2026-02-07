const API_URL = 'http://localhost:5000/api/employees';

async function fetchEmployees() {
  const res = await fetch(API_URL);
  const data = await res.json();
  const list = document.getElementById('employee-list');
  list.innerHTML = '';
  data.forEach(emp => {
    const li = document.createElement('li');
    li.textContent = `${emp.name} - ${emp.role}`;
    list.appendChild(li);
  });
}

document.getElementById('employee-form').addEventListener('submit', async e => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const role = document.getElementById('role').value;
  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, role })
  });
  fetchEmployees();
});

fetchEmployees();
