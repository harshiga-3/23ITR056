

const express = require('express');
const app = express();

const PORT = 3000;


app.use(express.json());


app.get('/', (req, res) => {
    res.send('Server is running!');
});

app.get('/api/evaluation-service/notifications', (req, res) => {
    
    res.json([
        { id: 1, type: 'placement', message: 'drive affordmed' },
        { id: 2, type: 'result', message: 'drive affordmed cleared' },
        { id: 3, type: 'event', message: 'drive affordmed cleared invitation' }
    ]);
});

app.post('/api/evaluation-service/notifications', (req, res) => {
    console.log(req.body);
    res.json({
        message: 'notification pushed successfully',
        data: req.body
    });
});


app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});