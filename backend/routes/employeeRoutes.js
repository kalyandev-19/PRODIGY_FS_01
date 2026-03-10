const express = require('express');
const router = express.Router();
const { getEmployees, addEmployee, getUsers, addPerson, deletePerson } = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getEmployees)
    .post(protect, addEmployee);

router.post('/add-person', protect, addPerson);
router.delete('/:id', protect, deletePerson);
router.get('/users', protect, getUsers);

module.exports = router;
