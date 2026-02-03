const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const { Client } = require('ssh2');
const path = require('path');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(express.static(path.join(__dirname, 'public')));

wss.on('connection', (ws) => {
    let conn = new Client();
    let isReady = false;

    ws.on('message', (msg) => {
        if (!isReady) {
            try {
                const cfg = JSON.parse(msg);
                conn.on('ready', () => {
                    isReady = true;
                    conn.shell((err, stream) => {
                        if (err) return ws.send('\r\n*** Shell Error: ' + err.message + ' ***\r\n');
                        stream.on('data', (d) => ws.send(d.toString()));
                        ws.on('message', (m) => { if (m.toString() !== '\0') stream.write(m); });
                        stream.on('close', () => { ws.close(); conn.end(); });
                    });
                }).on('error', (err) => {
                    ws.send('\r\n*** SSH Error: ' + err.message + ' ***\r\n');
                }).connect({
                    host: cfg.host,
                    port: 22,
                    username: cfg.user,
                    password: cfg.pass
                });
            } catch (e) { ws.close(); }
            return;
        }
    });
});

const PORT = process.env.PORT || 3000;
const IP = process.env.IP || '0.0.0.0'

server.listen(PORT, IP, () => {
    console.log(`*** ==> TinyTerminal <== ***\n\n`);
    console.log(`*** Log into the terminal of another computer using this port => ${PORT} ***`);
});