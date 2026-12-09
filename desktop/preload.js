const {contextBridge}=require('electron');
contextBridge.exposeInMainWorld('diaaDesktop',{isDesktop:true,version:'1.0.0'});
