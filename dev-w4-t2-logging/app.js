const express = require('express');
const pino = require('pino');

const logger = pino({ level: 'info' });

const app = express();

app.get('/', (req, res) => {
    logger.info({ message: "Root endpoint hit", service: "backend" });
    res.send("Hello Vectro Team");
});

app.listen(3000, () => {
    logger.info({ message: "Server started", port: 3000 });
});
