import { app, BrowserWindow, Menu } from "electron/main";
import path from "path"

function createWindow(){
    const window = new BrowserWindow({
        width:1200,
        height:800,
        minWidth:900,
        minHeight:600,
        title:"Trackly",
        webPreferences:{
            contextIsolation:true,
            nodeIntegration:false
        }
    })

    // window.webContents.openDevTools();

    if (!app.isPackaged){
        window.loadURL("http://localhost:5173/")
    }else{
        window.loadFile(path.join(app.getAppPath(),"dist","index.html"))
    }
}

app.whenReady().then(()=>{
    Menu.setApplicationMenu(null);
    createWindow();
    app.on("activate",()=>{
        if(BrowserWindow.getAllWindows().length==0){
            createWindow();
        }
    })
})

app.on("window-all-closed",()=>{
    if(process.platform!="darwin"){
        app.quit();
    }
})