// server.js
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

// 1. Crear un archivo de ejemplo automáticamente
const archivoEjemplo = path.join(__dirname, "datos.txt");
if (!fs.existsSync(archivoEjemplo)) {
  fs.writeFileSync(
    archivoEjemplo,
    "¡Hola desde Node.js! 🚀\nEste archivo fue creado automáticamente.",
  );
  console.log('📄 Archivo "datos.txt" creado.');
}

// 2. Crear el servidor HTTP
const servidor = http.createServer((req, res) => {
  console.log(`📥 Petición recibida: ${req.url}`);

  if (req.url === "/") {
    // Página principal
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`
      <html>
        <body style="font-family: sans-serif; padding: 20px;">
          <h1>🚀 Mi Primer Servidor Node.js</h1>
          <p>Esto NO es el navegador. Esto es Node.js en el servidor.</p>
          <ul>
            <li><a href="/leer">Leer archivo local</a></li>
            <li><a href="/info">Ver información del sistema</a></li>
          </ul>
        </body>
      </html>
    `);
  } else if (req.url === "/leer") {
    // Leer archivo del sistema (¡Esto el navegador NO puede hacer!)
    try {
      const contenido = fs.readFileSync(archivoEjemplo, "utf-8");
      res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
      res.end(`Contenido del archivo:\n\n${contenido}`);
    } catch (error) {
      res.writeHead(500);
      res.end("Error al leer el archivo");
    }
  } else if (req.url === "/info") {
    // Mostrar información del entorno Node
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify(
        {
          versionNode: process.version,
          plataforma: process.platform,
          memoriaUsada: process.memoryUsage().heapUsed / 1024 / 1024 + " MB",
          uptime: process.uptime() + " segundos",
        },
        null,
        2,
      ),
    );
  } else {
    // 404
    res.writeHead(404);
    res.end("Página no encontrada");
  }
});

// 3. Encender el servidor
servidor.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
  console.log("🛑 Presiona Ctrl+C para detenerlo");
});
