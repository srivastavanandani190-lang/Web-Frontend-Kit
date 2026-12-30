
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/mydatabase')
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));


// 1. SCHEMA - Structure of the data
const userSchema = new mongoose.Schema({
    first_name: {
        type: String,
        required: true,
        minlength: 2,
        maxlength: 50
    },
    last_name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    gender: {
        type: String,
        required: true
    },
    ip_address: {
        type: String,
        required: true
    }
});


// 2. MODEL - Used to perform CRUD operations
const User = mongoose.model('User', userSchema);


// Middleware
app.use((req, res, next) => {
    console.log(`${req.method} request for ${req.url}`);
    req.myname = 'Nandani Srivastava';
    next();
});

app.use((req, res, next) => {
    console.log(`Hello ${req.myname}`);
    next();
});


// READ ALL USERS
app.get('/api/users', async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


// READ USER BY ID
app.get('/api/users/:id', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (err) {
        res.status(400).json({ message: 'Invalid user ID' });
    }
});


// CREATE USER
app.post('/api/users', async (req, res) => {
    try {
        const body = req.body;

        const newUser = await User.create({
            first_name: body.first_name,
            last_name: body.last_name,
            email: body.email,
            gender: body.gender,
            ip_address: body.ip_address
        });

        res.status(201).json({
            message: 'User created successfully',
            user: newUser
        });

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});


// UPDATE USER (PUT - complete update)
app.put('/api/users/:id', async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({
            message: 'User updated successfully',
            user: updatedUser
        });

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});


// UPDATE USER (PATCH - partial update)
app.patch('/api/users/:id', async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({
            message: 'User partially updated',
            user: updatedUser
        });

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});


// DELETE USER
app.delete('/api/users/:id', async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.id);

        if (!deletedUser) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json({
            message: 'User deleted successfully',
            user: deletedUser
        });

    } catch (err) {
        res.status(400).json({ message: 'Invalid user ID' });
    }
});


// Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
