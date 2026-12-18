
const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8'
    });

    res.end(JSON.stringify({
        message: 'Movies API is running',
        author: 'Mukhametbay Gauhar',
        variant: 2
    }));
});

server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
