//console.log("hello");
//const {name1,name2}=require('./name.js');
//const {sayhi}=require('./function.js');

//sayhi(name1);
//sayhi(name2);






/*const http=require('http');
const server=http.createServer((req,res)=>{
   
   if(req.url==='/'){
    res.end("welcome to our home page");
   }
   else if(req.url==='/about'){
    res.end("welcome to our about page");
   }
   else {
    res.end("page not fount")
   }
})

server.listen(5000,()=>{
    console.log("server is listening on port 5000");
})*/

///////////
/*const express=require('express');
const app=express();

app.get('/',(req,res)=>{
    res.send("welcome to the home page");
});
app.get('/about',(req,res)=>{
    res.send("welcome to the about page");
});

app.listen(5000,()=>{
    console.log("server is listening on port 5000");
});*/
const express=require('express');
const app=express();
const books=[
    {id:1,title:"Book 1",author:"Author 1"},
    {id:2,title:"Book 2",author:"Author 2"},
    {id:3,title:"Book 3",author:"Author 3"}
];


app.get('/books',(req,res)=>{
    res.send(books);
});

app.get('/books/:id',(req,res)=>{
    const book=books[parseInt(req.params.id)];
    res.send(book);
});
//After Express parses it, req.body contains a JavaScript object.
app.use(express.json());

app.post('/books',(req,res)=>{
    const newBook=req.body;
    books.push(newBook);
    res.status(201).send(newBook);
});

app.delete('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);

    if (!books[bookId]) {
        return res.status(404).send("Book not found");
    }
//array.splice(start, deleteCount, item1, item2, ...);
//Removes deleteCount element starting at index start.
    books.splice(bookId, 1);

    res.status(200).send("Book deleted successfully");
});

app.listen(5000,()=>{
    console.log("server is listening on port 5000");
});

