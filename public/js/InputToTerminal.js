class InputToTerminal {

    constructor(terminal, data) {
        const getVar = (name) => styles.getPropertyValue(name).trim();
        const { host, username, password } = data;
        this.error = 0;
        this.term = new Terminal({
            fontFamily: '"Source Code Pro", monospace',
            fontSize: 14,
            fontWeight: 'bold',
            theme: {
                background: getVar('--back'),
                foreground: getVar('--opposite'),
                cursor: getVar('--opposite'),
                selection: getVar('--code_message') + '33',
                red: getVar('--code_root'),
                green: getVar('--code_function'),
                magenta: getVar('--code_message'),
                blue: getVar('--code_message')
            },
            cursorBlink: true,
            cursorStyle: 'bar',
            scrollback: 7000,
            convertEol: true,
            letterSpacing: 1,
            lineHeight: 1.2
        });
        this.screen = "";
        const all = {
            host: host,
            user: username,
            pass: password
        };
        this.term.open(terminal);
        manageTransmition(all);
        checkError();
    }

    manageTransmition(data) {
        this.socket = new WebSocket('ws://' + window.location.host);
        this.socket.onopen = () => socket.send(JSON.stringify(data));
        this.socket.onmessage = (e) => {
            if(e.data.contains("Error")) this.error = 1;
            term.write(e.data);
        }
        this.socket.onclose = () => this.error = 2;
        term.onData(d => socket.send(d));
    }

    checkError() {
        const check = setInterval(() => {
            if(this.error == 1) {
                clearInterval(check);
                throw new Error("Error during comunication")
            } else if(this.error == 2) {
                clearInterval(check);
                throw new Error("Comunication closed")
            }
        }, 100)
    }

}