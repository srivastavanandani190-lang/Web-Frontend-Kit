const express = require('express');
const users=require('./MOCK_DATA.json');
const fs=require('fs');
const app = express();
const PORT = 3000;
app.get('/api/users', (req, res) => {
    res.json(users);
});
app.use((req, res, next) => {
    console.log(`${req.method} request for ${req.url}`);
    req.myname='Nandani Srivastava';
    //res.end('Middleware executed');
    next();
});

app.use((req, res, next) => {
    console.log(`Hello ${req.myname}`);
    next();
});

app.get('/users', (req, res) => {
    const html = `
    <ul>
    ${users.map(user => `<li>${user.first_name}</li>`).join('')}
    </ul>
    `;
    res.send(html);
});

//dynamic route
app.route('/api/users/:id')
.get((req, res) => {
const id=Number(req.params.id);
const user=users.find(u=>u.id===id);
return user ? res.json(user) : res.status(404).send('User not found');
})
.put((req, res) => {
    res.json({ message: 'PUT request received' });
})
.delete((req, res) => {
    res.json({ message: 'DELETE request received' });
});

//browser by default get request

//middleware to parse JSON body
app.use(express.urlencoded({ extended: false }));

app.post('/api/users', (req, res) => {
    const body=req.body;
    //console.log(body);
    users.push({...body,id:users.length+1});
    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), (err,data) => {
    res.json({ message: 'POST request received' });
    });
});

app.patch('/api/users/:id', (req, res) => {
    const body=req.body;
    users.forEach((user,index)=>{
        user.id==req.params.id ? users[index]={...user,...body} : user;
    }
    );
    fs.writeFile('./MOCK_DATA.json', JSON.stringify(users), (err,data) => {
        res.json({ message: `PATCH request received for user with ID ${req.params.id}` });
    });
});

app.delete('/api/users/:id', (req, res) => {
    res.json({ message: `DELETE request received for user with ID ${req.params.id}` });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});