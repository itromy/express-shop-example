# Express Shop

Ein kleiner Übungs-Shop mit [Node.js](https://nodejs.org/) und [Express](https://expressjs.com/), entstanden im Rahmen eines Node.js-Kurses. Die Seiten sind statische HTML-Dateien und werden von Express-Routen ausgeliefert.

## Voraussetzungen

- Node.js (getestet mit v22)
- npm

## Installation & Start

```bash
npm install
npm start            # startet mit nodemon (Neustart bei Änderungen)
# oder
npm run start-server # startet einmalig mit node
```

Danach ist die App unter <http://localhost:3000> erreichbar.

## Routen

| Methode | Pfad                 | Beschreibung                                       |
|---------|----------------------|----------------------------------------------------|
| GET     | `/`                  | Startseite („Willkommen im Express Shop“)          |
| GET     | `/admin/add-product` | Formular zum Hinzufügen eines Produkts             |
| POST    | `/admin/add-product` | Nimmt den Produktnamen (`title`) entgegen, loggt ihn und leitet auf `/` weiter |
| *       | alles andere         | 404-Seite                                          |

Statische Dateien aus `public/` werden direkt ausgeliefert, z. B. `public/css/main.css` unter `/css/main.css`.

## Projektstruktur

```
.
├── app.js                  # Einstiegspunkt: Middleware, Routen, Server
├── routes/
│   ├── startRoute.js       # Startseite
│   └── adminRoutes.js      # Admin-Bereich (/admin/...)
├── views/
│   ├── start.html
│   ├── 404.html
│   └── admin/
│       └── add-product.html
├── public/                 # statische Dateien (CSS, JS, Bilder)
│   └── css/
│       ├── main.css        # Design-Tokens, Basis, Header, Navi, Footer, Buttons
│       ├── add-product.css
│       └── 404.css
└── utils/
    └── rootDir.js          # absoluter Pfad zum Projektordner
```

## Neue Seite hinzufügen

1. HTML-Datei in `views/` anlegen (Rahmen z. B. aus `start.html` übernehmen).
2. Route in `routes/` anlegen und die Datei mit `res.sendFile(path.join(rootDir, 'views', '…'))` ausliefern.
3. Router in `app.js` **vor** dem 404-Fallback mit `app.use(...)` einbinden.
4. Link in der Navigation (`<nav class="site-nav">`) aller Seiten ergänzen.
