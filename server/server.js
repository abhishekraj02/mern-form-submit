const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/formDataDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Schema
const FormSchema = new mongoose.Schema({
  name: String,
  email: String,
});
const Form = mongoose.model('Form', FormSchema);

// Route
app.post('/submit', async (req, res) => {
  try {
    const form = new Form(req.body);
    await form.save();
    res.status(200).send('Form submitted!');
  } catch (err) {
    res.status(500).send(err);
  }
});

app.listen(5000, () => console.log('Server running on port 5000'));
