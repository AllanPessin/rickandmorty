// Localize a seção 'browsers' dentro de module.exports = function(config) { ... }
module.exports = function (config) {
    config.set({
        // ... outras configurações

        // Troque 'Chrome' ou 'Chromium' pelo 'ChromeHeadless'
        browsers: ['ChromeHeadless'], // Esta é a solução de "causa raiz" para ambientes sem GUI.

        // ... outras configurações
    });
};
