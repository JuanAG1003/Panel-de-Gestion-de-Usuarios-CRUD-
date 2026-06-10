# Panel de Administración de Usuarios


Aplicación de gestión que permite administrar una base de datos local de usuarios, implementando una arquitectura de estado global de nivel empresarial.

## Características Principales

* Gestión completa de usuarios (Agregar, Eliminar, Leer datos con ID, nombre y descripción).
* Estado global manejado profesionalmente con una *Store* central.
* Lógica de negocio modularizada en *Slices* independientes.

## Tecnologías Utilizadas

* **React** (v18+ / Vite)
* **Redux Toolkit**
* **JavaScript** (ES6+)
* **Manejo de Estilos:** CSS Modules
* **Calidad de Código:** ESLint (Neostandard)

## 📦 Instalación y Configuración

1. Clona este repositorio:
```bash
git clone https://github.com/JuanAG1003/Panel-de-Gestion-de-Usuarios-CRUD-
```
2. Navega a la carpeta del proyecto:
```bash
cd Panel-de-Gestion-de-Usuarios-CRUD-
```
3. Instala las dependencias:
```bash
npm install
```
4. Inicia el servidor de desarrollo:
```bash
npm run
```

## Aprendizajes Clave y Desafíos
* Conceptos Practicados: Configuración de la Store en Redux Toolkit y uso del patrón Provider.

* Desafío Técnico Resuelto: Escalar el manejo de estado más allá de las herramientas nativas de React. Aprendí a dividir el estado global en Slices, creando una sección exclusiva para los "Users", lo cual me permitió manejar el CRUD de forma aislada, limpia y lista para escalar en una aplicación real.