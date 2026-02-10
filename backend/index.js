const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());

const data=[
    {id:1,name:'Aditya Singh',age:22},
    {id:2,name:'John Doe',age:30},
    {id:3,name:'Jane Smith',age:25}
]

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/getdata', (req, res) => {
    res.json(data);
});

app.post('/postdata', (req, res) => {
    const newData = req.body;
    data.push(newData);
    res.json({ message: 'Data added successfully', data: newData });
});

app.delete('/deletedata/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = data.findIndex(item => item.id === id);   
    if (index !== -1) {
        const deletedItem = data.splice(index, 1);
        res.json({ message: 'Data deleted successfully', data: deletedItem });
    } else {
        res.status(404).json({ message: 'Data not found' });
    }   
});


app.put('/updatedata/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const updatedData = req.body;
    const index = data.findIndex(item => item.id === id);       
    if (index !== -1) {
        data[index] = { ...data[index], ...updatedData };
        res.json({ message: 'Data updated successfully', data: data[index] });
    }
    else {
        res.status(404).json({ message: 'Data not found' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});