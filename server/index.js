const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;

  console.log('Received contact form submission:');
  console.log('Name:', name);
  console.log('Email:', email);
  console.log('Message:', message);

  // In a real application, you might send an email or save to a database here.

  res.status(200).json({
    success: true,
    message: 'Thank you for contacting NEXAI. We have received your message and will get back to you soon!'
  });
});

app.get('/', (req, res) => {
  res.send('NEXAI API is running...');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
