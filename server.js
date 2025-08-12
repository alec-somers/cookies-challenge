const cookieParser = require('cookie-parser');
const express = require('express');
const app = express();
const port = 8000;
app.use(cookieParser());


app.get('/', (req, res) => {
    res.status(200).send('Server is running! Go to /login to test cookies');
})

app.get('/login', (req, res) => {
    res.cookie("name", "juan");
    res.status(200).send("juan")
})

app.get('/hello', (req, res) =>{
    const { name } = req.cookies;
    res.status(200).send(`Hello ${name}`);
})

app.listen(port, () => {console.log("server up on ", port)})