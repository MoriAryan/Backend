import express from 'express';
const app = express();

app.get('/',(req,res)=>{
    res.send("you reached the server");
});

app.get('/api/ninis',(req,res)=>{
    const Ninis = [
        {
            id: 1,
            title: "nini 1",
            content: "Bagasa aave che"
        },
        {
            id: 2,
            title: "nini 2",
            content: "Bav Bagasa aave che"
        },
        {
            id: 3,
            title: "nini 3",
            content: "Aankhu gherai che"
        },
        {
            id: 4,
            title: "nini 4",
            content: "Nini aa gai"
        }
    ];
    res.send(Ninis);
});
const port = process.env.PORT || 5000;

app.listen(port, ()=>{
    console.log(`We are running the server at ${port}`);
})