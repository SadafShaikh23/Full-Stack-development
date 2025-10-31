const express = require('express');

const app = express();

app.get('/',(req, res) => {
    res.send('hello from nodejs');
});
app.get('/student',(req, res) => {
        res.json([
            "Sadaf","OK"
            ])
});

app.listen(3000, () =>{
        console.log('Listening on 3000');
});
