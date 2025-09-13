const express = require('express');

const app = express();

app.use(express.json());

let posts = [];
let comments = [];

let postId = 1;
let commentId = 1;

app.post('/posts', (req, res) => {
    const { title, content } = req.body;
    if (!title || !content) {
        return res.json({ error: 'Title and content are required' });
    }
    const newPost = { id: postId++, title, content, createdAt: new Date() };
    posts.push(newPost);
    res.json(newPost);
});

app.get('/posts', (req, res) => {
    res.json(posts);
});

app.put('/posts/:id', (req, res) => {
    const { id } = req.params;
    const { title, content } = req.body;
    const post = posts.find(p => p.id == id);
    if (!post) {
        return res.json({ error: 'Post not found' });
    }
    if (title) post.title = title;
    if (content) post.content = content;
    res.json(post);
});


app.delete('/posts/:id', (req, res) => {
    const { id } = req.params;
    posts = posts.filter(p => p.id != id);
    comments = comments.filter(c => c.postId != id);
    res.json({ message: 'Post deleted' });
});

app.post('/posts/:postId/comments', (req, res) => {
    const { Id } = req.params;
    const { author , text} = req.body;  

    const post = posts.find(p => p.id == postId);
    if (!post) {
        return res.json({ error: 'Post not found' });
    }   
});


    app.post("/posts/:id/comments", (req, res) => {

    const { id} = req.params ;
    const { author , text } = req.body;

    });

    const post = posts.find(p => p.id == id);
    if (!post) {
        return res.json({ error: 'Post not found' });
    }

    if (!author || !text) {
        return res.json({ error: 'Author and text are required' });
    }

    const newComment = { id: commentId++, postId: post.id, author, text, createdAt: new Date() };
    comments.push(newComment);
    res.json(newComment);

app.get('/posts/:postId/comments', (req, res) => {
    const { postId } = req.params;
    const postComments = comments.filter(c => c.postId == postId);
    res.json(postComments);
});

app.delete('/comments/:id', (req, res) => {
    const { id } = req.params;
    comments = comments.filter(c => c.id != id);
    res.json({ message: 'Comment deleted' });
});

const PORT = 3000;
app.listen(PORT , () => console.log("server is running"))


















