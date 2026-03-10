const Employee = require('../models/Employee');
const User = require('../models/User');

// @desc    Get employees
// @route   GET /api/employees
// @access  Private
const getEmployees = async (req, res) => {
    try {
        if (req.user.role === 'admin') {
            // Admin can see all employees
            const employees = await Employee.find().populate('user', 'name email role');
            res.status(200).json(employees);
        } else {
            // User can only see their own employee record
            const employee = await Employee.findOne({ user: req.user.id }).populate('user', 'name email role');
            res.status(200).json(employee ? [employee] : []);
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add or update employee details
// @route   POST /api/employees
// @access  Private
const addEmployee = async (req, res) => {
    try {
        const { position, department, salary, phoneNumber, targetUserId } = req.body;
        
        // Determine which user's employee record to update
        let userId = req.user.id;
        
        // Admin can specify a target user to add details for
        if (req.user.role === 'admin' && targetUserId) {
            userId = targetUserId;
            // Validate that the target user exists
            const targetUser = await User.findById(userId);
            if (!targetUser) {
                return res.status(404).json({ message: 'Target user not found' });
            }
        } else if (targetUserId && targetUserId !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to add details for other users' });
        }

        // Check if employee record already exists
        let employee = await Employee.findOne({ user: userId });

        if (employee) {
            // Update
            employee.position = position || employee.position;
            employee.department = department || employee.department;
            
            // Only admin can update salary, or maybe user can too for this demo? 
            // Let's restrict salary update to admin if they are updating it
            if (salary !== undefined) {
                if (req.user.role === 'admin') {
                    employee.salary = salary;
                } else if (!employee.salary) {
                    employee.salary = salary; // Allow setting initial salary if not set
                }
            }
            
            employee.phoneNumber = phoneNumber || employee.phoneNumber;
            await employee.save();
            return res.status(200).json(employee);
        } else {
            // Create
            employee = await Employee.create({
                user: userId,
                position,
                department,
                salary: salary || 0,
                phoneNumber
            });
            return res.status(201).json(employee);
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all registered users (for Admin to assign employee details)
// @route   GET /api/employees/users
// @access  Private/Admin
const getUsers = async (req, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized as an admin' });
        }
        const users = await User.find({ role: 'user' }).select('-password');
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a completely new person (User + Employee record)
// @route   POST /api/employees/add-person
// @access  Private/Admin
const addPerson = async (req, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized as an admin' });
        }

        const { name, email, password, position, department, salary, phoneNumber } = req.body;

        // Check if user email already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User with this email already exists' });
        }

        // 1. Create User
        const newUser = await User.create({
            name,
            email,
            password,
            role: 'user', // Default to user, admin can't create other admins this way
            isVerified: true
        });

        // 2. Create Employee
        const newEmployee = await Employee.create({
            user: newUser._id,
            position,
            department,
            salary: salary || 0,
            phoneNumber
        });

        const employeeWithUser = await Employee.findById(newEmployee._id).populate('user', 'name email role');
        res.status(201).json(employeeWithUser);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete an employee and their associated user account
// @route   DELETE /api/employees/:id
// @access  Private/Admin
const deletePerson = async (req, res) => {
    try {
        if (req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized as an admin' });
        }

        const employeeId = req.params.id;

        const employee = await Employee.findById(employeeId);
        
        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }

        const userId = employee.user;

        // 1. Delete Employee
        await Employee.findByIdAndDelete(employeeId);
        
        // 2. Delete User account as well
        await User.findByIdAndDelete(userId);

        res.status(200).json({ message: 'Person (Employee and User account) deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getEmployees,
    addEmployee,
    getUsers,
    addPerson,
    deletePerson
};
