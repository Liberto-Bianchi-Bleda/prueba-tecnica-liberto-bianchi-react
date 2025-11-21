# Prueba técnica Liberto Bianchi Bleda

## Descripción

Esta aplicación permite a los usuarios gestionar una lista de cadenas de texto mediante una interfaz sencilla.  
Las funcionalidades principales incluyen:

- Añadir nuevas entradas de texto desde un input.
- Seleccionar y eliminar elementos de la lista.
- Eliminar elementos haciendo doble click.
- Deshacer el último cambio realizado.

El proyecto está desarrollado con **React**, **TypeScript** y **Next.js**, siguiendo buenas prácticas de organización de código y un enfoque de **Atomic Design**.

## Enfoques aplicados

- **Atomic Design para organización de componentes:**  
  Separación en atoms (botones, inputs), molecules (modal de añadir item) y organisms (ItemManagementBox) para facilitar la reutilización y escalabilidad del proyecto.
- **Separación de responsabilidades y gestión de estado:**  
  `Home` controla la lista global y el modal, mientras que `ItemManagementBox` gestiona selección de items y errores, manteniendo el código limpio y modular.
- **Hooks personalizados:**  
  Uso de `useUndo` para permitir deshacer cambios, mostrando capacidad de extraer lógica reusable y manejar historial de estados de manera eficiente.
- **UX y validaciones:**  
  Validaciones para evitar añadir items vacíos, mostrar errores al intentar borrar sin selección, limpieza automática de errores al añadir un item, y eliminación opcional mediante doble click para mejorar la experiencia de usuario.

## Capacidades demostradas

- **React + TypeScript avanzado:**  
  Manejo de estados complejos y tipado estricto, modularización de componentes siguiendo buenas prácticas.
- **Gestión de listas y lógica de selección:**  
  Selección de items, borrado individual y múltiple, y deshacer cambios usando hooks personalizados.
- **Buenas prácticas de estructura y escalabilidad:**  
  Atomic Design y organización clara de carpetas, con código mantenible y fácil de entender.
- **UX y manejo de errores:**  
  Feedback inmediato al usuario sobre acciones incorrectas y experiencia consistente mediante modal y validaciones internas.

## Cómo correr el proyecto

1. Abrir la carpeta del proyecto en tu terminal.
2. Instalar dependencias:

```bash
npm install
npm run dev
```

3. Correr el proyecto:

```bash
npm run dev
```
