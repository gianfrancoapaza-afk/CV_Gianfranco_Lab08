const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    // Evitar solicitud de favicon.ico 
    if (req.url === '/favicon.ico') {
        res.writeHead(204);
        res.end();
        return;
    }

    // Si la ruta es "/" enviamos al index.html por defecto
    let url = req.url === '/' ? '/index.html' : req.url;

    // Obtenemos la ruta absoluta del archivo en la carpeta 'public' 
    const filePath = path.join(__dirname, 'public', url);

    // Obtenemos la extensión para determinar el Content-Type 
    const ext = path.extname(filePath);
    let contentType = 'text/html';

    switch (ext) {
        case '.js': contentType = 'text/javascript'; break;
        case '.css': contentType = 'text/css'; break;
        case '.json': contentType = 'application/json'; break;
        case '.png': contentType = 'image/png'; break;
        case '.jpg': contentType = 'image/jpeg'; break;
    }

    // Leer y servir el archivo 
    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404, { 'Content-Type': 'text/html' });
                res.end('<h1>404 - Página no encontrada</h1>');
            } else {
                res.writeHead(500);
                res.end('Error del servidor: ' + err.code);
            }
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content);
        }
    });
});

server.listen(PORT, () => {
    console.log(`Servidor de Gianfranco en: http://localhost:${PORT}/index.html`);
});