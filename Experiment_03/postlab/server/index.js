// Experiment 03 - PostLab: Calculator API
const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/calculate', (req, res) => {
  const { a, b, op } = req.body;
  let result;
  switch(op) {
    case '+': result = a + b; break;
    case '-': result = a - b; break;
    case '*': result = a * b; break;
    case '/': result = b !== 0 ? a / b : 'Error: Division by zero'; break;
    default: result = 'Unknown operator';
  }
  res.json({ result, expression: `${a} ${op} ${b}` });
});

app.listen(5000, () => console.log('PostLab server on port 5000'));
