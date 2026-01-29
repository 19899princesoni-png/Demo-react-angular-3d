# Monorepo: Angular & React Applications

This repository contains two applications:

1. **Angular App** (main host app)
   - Built using Angular CLI
   - Hosts the React app as an iframe
   - Also demonstrates React component integration within Angular
   - Folder: `abc-demo-angular`

2. **React App**
   - Built using Create React App
   - Can be run and developed independently
   - Folder: `react-app` (please create if not present)

## Getting Started

### Angular App
1. Navigate to the Angular app folder:
   ```bash
   cd abc-demo-angular
   ```
2. Follow the instructions in `abc-demo-angular/README.md` to install dependencies and run the app.

### React App
1. Navigate to the React app folder:
   ```bash
   cd react-app
   ```
2. Follow the instructions in `react-app/README.md` to install dependencies and run the app.

## Architecture
- The **Angular app** is the main application. It hosts the React app inside an iframe and also demonstrates direct React component integration.
- The **React app** is a standalone application, but can be embedded in the Angular app for micro-frontend or integration scenarios.

---

For more details, see the README files in each respective folder.
