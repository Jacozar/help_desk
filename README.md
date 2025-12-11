# GestorIncidenciasApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.6.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
## Publicación y Despliegue

Para publicar y desplegar esta aplicación Angular, sigue estos pasos:

1. **Instalación de dependencias**
	- Ejecuta `npm install` para instalar todas las dependencias necesarias.

2. **Compilación de la aplicación**
	- Ejecuta `ng build` para generar los archivos de producción en la carpeta `dist/`.

3. **Despliegue en servidor web**
	- Copia el contenido de la carpeta `dist/gestor-incidencias-app` al directorio público de tu servidor web (por ejemplo, Apache, Nginx o servicios cloud como Vercel, Netlify, Firebase Hosting, etc.).

4. **Configuración del entorno**
	- Asegúrate de configurar correctamente las variables de entorno y endpoints de la API en el archivo de configuración correspondiente.

5. **Backend/API**
	- Si la aplicación depende de un backend (por ejemplo, el archivo `server.js`), sigue las instrucciones para instalar dependencias y ejecutarlo, y asegúrate de que esté accesible desde la app.

6. **Revisión final**
	- Verifica que no haya datos sensibles en el repositorio antes de publicar.
	- Comprueba que la aplicación funciona correctamente en el entorno de producción.

7. **Documentación adicional**
	- Para más detalles sobre la estructura del proyecto y configuración, consulta el archivo `ESTRUCTURA_PROYECTO.md`.
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
