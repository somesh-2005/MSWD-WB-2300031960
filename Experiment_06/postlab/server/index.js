// Experiment 06 - PostLab: Employee Schema with validation
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
app.use(cors()); app.use(express.json());

mongoose.connect('mongodb://localhost:27017/lab06post');

const employeeSchema = new mongoose.Schema({
  empId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  department: { type: String, enum: ['HR', 'IT', 'Finance', 'Marketing'], required: true },
  salary: { type: Number, min: 0 },
  joiningDate: { type: Date, default: Date.now },
  isActive: { type: Boolean, default: true }
});

const Employee = mongoose.model('Employee', employeeSchema);

app.get('/api/employees', async (req, res) => res.json(await Employee.find()));
app.post('/api/employees', async (req, res) => {
  try { res.status(201).json(await new Employee(req.body).save()); }
  catch (e) { res.status(400).json({ error: e.message }); }
});

app.listen(5000, () => console.log('PostLab server on port 5000'));
