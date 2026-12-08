export function createWelcomeEmailTemplate(name, clientURL) {
  return `
        <!DOCTYPE html>
        <html lang="fr">
        <head>
            <meta charset="utf-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>Welcome to Messenger</title>
        </head>
        <body>
            <header>
            <h1>Bonjour ${name}</h1>
            </header>
            <main>
            <a href="${clientURL}">Ouvrir l'application</a>
            </main>
            <footer>
            <p>Pied de page</p>
            </footer>
            <script src="script.js" defer></script>
        </body>
        </html>

    `;
}
