# Juego de Tic Tac Toe con Node.js y WebSockets

Este proyecto implementa el clásico juego **Tic Tac Toe** en tiempo real tomando como base el ejemplo de la presentación de **Introducción a Node**. El objetivo principal fue construir una aplicación práctica para comprender a fondo cómo funciona la comunicación bidireccional mediante **WebSockets** utilizando la librería `ws`.

## Objetivo y enfoque

En lugar de delegar la lógica a cada navegador, el diseño sigue un enfoque: el backend concentra todo el estado de la partida y valida cada acción antes de aplicarla. De este modo, el cliente se mantiene liviano y se evitan jugadas inválidas o estados desincronizados entre jugadores.

## Arquitectura y funcionamiento

- **Identificación y gestión de clientes:** Cada vez que un cliente establece conexión con el servidor, se le genera un identificador aleatorio y se registra dentro de un `Map` junto con su socket abierto, lo que facilita administrar las conexiones activas.
- **Estado global de la partida:** El juego mantiene sus propias variables globales en el servidor para llevar el control centralizado del desarrollo de la partida.
- **Selección y registro de ficha:** Al incorporarse, el cliente solo necesita enviar qué ficha desea utilizar. El servidor vincula esa elección directamente con el socket correspondiente.
- **Validación estricta de jugadas:** Durante la partida, el servidor únicamente recibe la casilla que el jugador intenta marcar y comprueba dos condiciones antes de aceptar el movimiento:
  1. Que efectivamente sea el turno de ese jugador.
  2. Que el símbolo asociado coincida con el que el servidor tiene registrado para esa conexión.

## Como funciones relevantes

Esta desarrollado para que los jugadores jueguen en pestañas diferentes; si hay mas de dos jugadores los que no pudieron obtener un simbolo para jugar, pueden ver en tiempo real como se desarrola el gameplay.

## Requisitos y ejecución

Asegúrate de tener instalado **Node.js** y **npm**. Luego, desde la carpeta raíz del proyecto, instala las dependencias y levanta el servidor:

```bash
npm install
node server.js
```

Abre el archivo main.htm en un navegador para empezar a Jugar.
