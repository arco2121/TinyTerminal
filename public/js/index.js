let debug = false
let stat = null;
const connect = async () => {
    const action = document.getElementById("action");
    const begin = document.getElementById("begin");
    begin.style.display = "none";
    action.style.display = "flex";
    const terminal_view = document.createElement("div");
    terminal_view.id = "terminal";
    const box = document.getElementById("starter");
    if(!stat) stat = box;
    const data = [
        document.getElementById("host").value,
        document.getElementById("user").value,
        document.getElementById("pass").value,
    ]
    const message = data[0] == "" ? "Host missing" : data[1] == "" ? "Username missing" : data[2] == "" ? "Password missing" : null;
    try {
        if(message) throw new Error();
        while(box.firstChild != null) box.removeChild(box.firstChild);
        box.appendChild(terminal_view);
        const terminal = new InputToTerminal(terminal_view, data);
    } catch (er) {
        action.removeChild(box);
        console.log(data[1])
        action.appendChild(stat);
        action.style.display = "none";
        begin.style.display = "flex";
        const error = document.createElement("div");
        error.classList.add("errore")
        error.innerText = message != null ? message : er ? er : "Cannot connect to the machine";
        document.body.appendChild(error);
        await wait(3000);
        error.style.animation = "disappear 0.2s ease-in-out forwards";
        await wait(200);
        document.body.removeChild(error);
    }
}
const changeTheme = async() => {
    const newSave = JSON.parse(localStorage.getItem("TinyTerminalSettings"))
    const stat = newSave['theme_light'] === true ? false : true
    newSave['theme_light'] = stat
    localStorage.setItem("TinyTerminalSettings", JSON.stringify(newSave)) 
    await wait(10)
    document.documentElement.setAttribute("theme", newSave['theme_light'])
}

document.addEventListener("DOMContentLoaded", async() => {
    document.getElementById("action").style.display = "none";
    if (!localStorage.getItem("TinyTerminalSettings"))
        localStorage.setItem("TinyTerminalSettings",JSON.stringify({ theme_light : false })) 
    let statu = JSON.parse(localStorage.getItem("TinyTerminalSettings"))
    if(!statu['theme_light'])
    {
        const newSave = JSON.parse(localStorage.getItem("TinyTerminalSettings"))
        newSave['theme_light'] = false 
        localStorage.setItem("TinyTerminalSettings",JSON.stringify(newSave)) 
    }
    statu = JSON.parse(localStorage.getItem("TinyTerminalSettings"))
    const status = statu['theme_light']
    document.documentElement.setAttribute("theme", status)
    await wait(300)
    document.documentElement.setAttribute("ready", 1)
})

document.getElementById("colorthemeBt")?.addEventListener("click", async() => {
    const statu = JSON.parse(localStorage.getItem("TinyTerminalSettings"))
    const status = statu['theme_light']
    if (debug) console.log("Status: " + status)
    await changeTheme()
})

document.querySelector(".connect")?.addEventListener("click", async() => {
    await connect();
})