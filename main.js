const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false, // Necessário para integração direta com Angular
            sandbox: false,
        },
    });

    // Modo Desenvolvimento: Conecta ao servidor do Angular (ng serve)
    // win.loadURL('http://localhost:4200');

    // Modo Produção: Carrega o build do Angular
    // win.loadFile(path.join(__dirname, 'dist/angular-app/index.html'));
    win.loadFile(
        path.join(
            'C:/Users/allan/Documents/Projetos/rickandmorty/dist/angular-app/browser/index.html'
        )
    );
}

app.whenReady().then(createWindow);
