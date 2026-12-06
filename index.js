const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) =>{
    res.json({
        nombre: "Mario Balam",
        Cancion_favorita: "Let Her Go"
    });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

