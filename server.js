const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); // Allows your frontend to talk to this API
app.use(express.json());

app.get('/api/message', (req, res) => {
    res.json({ text: "Hello from the Node.js Backend!" });
});

app.listen(4000, () => console.log('Server running on port 4000'));
