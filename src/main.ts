import express from 'express';

const app = express();

app.use(express.json());

interface Post {id: number;
title: string;
  content?: string; 
}

const posts: Post[] = [
  { 
    id: 1, 
    title: "First Post", 
    content: "my first Post", 
  } 
];

app.get('/post', (req, res) => {
    res.json({
        records: posts
    });
});

app.get('/post/:id', (req, res) => {
    const id = req.params.id;
    const post = posts.find(p => p.id == Number(id)); 
    
    if (!post) {
        return res.status(404).json({ message: "Post not found" });
    }
    
    res.json(post);
});

app.post('/post', (req, res) => {
    const { id, title, content } = req.body;
    
    posts.push({ id: Number(id), title, content });
    res.json({
        success: true
    });
});

app.put('/post/:id', (req, res) => {
    const id = req.params.id;
    const { title, content } = req.body;
    
    const index = posts.findIndex(p => p.id == Number(id));
    
    if (index === -1) {
        return res.status(404).json({ message: "Post tidak ditemukan" });
    }

    posts[index] = { ...posts[index], title, content }; 
    
    res.json({
        success: true,
        updatedData: posts[index]
    });
});

app.delete('/post/:id', (req, res) => {
    const id = req.params.id;
    const index = posts.findIndex(p => p.id == Number(id));

    if (index === -1) {
        return res.status(404).json({ message: "Post tidak ditemukan" });
    }
    posts.splice(index, 1);

    res.json({
        success: true,
        message: `Post dengan ID ${id} berhasil dihapus`
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server started on http://localhost:3000`);
});