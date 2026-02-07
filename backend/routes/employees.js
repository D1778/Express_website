const express = require('express');
const router = express.Router();

let employees = [
  { id: 1, name: 'DINU DEVEES GEORGE', role: 'Developer' },
  { id: 2, name: 'ANU GEORGE', role: 'Multitasker' }
];

router.get('/', (req, res) => res.json(employees));

router.post('/', (req, res) => {
  const newEmployee = { id: employees.length + 1, ...req.body };
  employees.push(newEmployee);
  res.json(newEmployee);
});

router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  employees = employees.map(emp => emp.id === id ? { ...emp, ...req.body } : emp);
  res.json({ message: 'Employee updated' });
});

router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  employees = employees.filter(emp => emp.id !== id);
  res.json({ message: 'Employee deleted' });
});

module.exports = router;
