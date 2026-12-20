# Cómo entregar

## 1. Probar que todo funciona en tu computador
```bash
npm install
npm run dev          # http://localhost:5173
npm run test:cov     # pruebas unitarias con cobertura
npm run e2e          # pruebas Cypress (la primera vez descarga Cypress)
```

## 2. Subir el proyecto a GitHub (repositorio público)
1. Entra a https://github.com e inicia sesión (o crea tu cuenta).
2. Arriba a la derecha: **+ → New repository**. Nombre: `lecturas-para-todos`. Marca **Public**. No agregues README (ya existe). **Create repository**.
3. En tu computador, abre una terminal en la carpeta del proyecto y ejecuta (cambia `TU-USUARIO`):
```bash
git init
git add .
git commit -m "Evaluación final Frontend II"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/lecturas-para-todos.git
git push -u origin main
```
   (`node_modules` no se sube: el `.gitignore` ya lo excluye.)
4. Abre el repositorio en el navegador, pulsa **Code** y copia la URL: ese es el **enlace de tu proyecto** para subir al AVA.

## 3. Qué subir al AVA
* El **ZIP con el código fuente** (sin `node_modules`).
* El **enlace del repositorio de GitHub**.
* El **video** grabado con Kaltura (sigue `docs/GUION_VIDEO.md`).
* El **documento de capturas** `docs/Capturas_Lecturas_para_Todos.docx`.

> Las instrucciones de la actividad mencionan "archivo HTML" y "Semana1": parece un texto heredado de otra actividad. Si tu profesor pide un nombre de archivo específico, úsalo para el ZIP (por ejemplo `Nombre_Apellido_PFY2202_EFT.zip`).
