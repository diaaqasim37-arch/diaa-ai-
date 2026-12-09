const {app,BrowserWindow}=require('electron');
const path=require('path');
let win=null;
function createWindow(){
 win=new BrowserWindow({width:1440,height:940,minWidth:900,minHeight:650,backgroundColor:'#0b1020',title:'Diaa AI',webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false}});
 win.loadURL('http://127.0.0.1:8765');
}
app.whenReady().then(createWindow);
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
