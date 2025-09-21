const express = require('express');
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require('uuid');


app.use(express.urlencoded({extended: true}));
 
app.set('view engine', 'ejs');
app.set("views", path.join(__dirname, "views"));
app.use(express.static( path.join(__dirname, "public")));


let posts =[
    {
        id: uuidv4(),
        username : "varad",
        content : "hello this is my first post"
    },
    {
        id: uuidv4(),
        username : "varad",
        content : "hello this is my second post"
    },
    {
        id: uuidv4(),
        username : "varad",
        content : "hello this is my third post"
    }
]

app.get('/posts', (req, res) => {
    res.render("index.ejs", {posts})
});

app.get('/posts/new', (req, res) => {
    res.render("new.ejs")
});

app.post('/posts', (req,res) => {
    let {username, content} = req.body;
    let id = uuidv4();
    posts.push({id, username, content});
    res.redirect('/posts'); 
});

app.get('/posts/:id/edit', (req, res) => {
    let {id} = req.params;
    let post = posts.find((p) => id === p.id);
    res.render("edit.ejs", { post });
});

app.patch('/posts/:id', (req, res) => { 
    let {id} = req.params;
    let newContent = req.body.content;
    console.log(newContent);
    res.send("patch request received")
});


app.get('/posts/:id', (req,res) => {
    let {id} = req.params;
    console.log(id);
    let post = posts.find((p) => id === p.id);
    res.render("show.ejs", { post });
});


app.listen(port, () => {
    console.log("listening to port 8080");
});