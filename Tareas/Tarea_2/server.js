import { randomUUID } from "node:crypto";
import {
  getCasillaLibre,
  getSimbolosDisponible,
  cargarPartida,
  getSimboloCirculo,
  getSimboloCruz,
  setSimbolosDisponibles,
  getTurnoPlayer,
  setTablero,
  nullPlayer,
  getValorPlayerO,
  getValorPlayerX,
  setIdPlayer,
  getTablero,
  getPlayerServer,
  cambiarTurno,
  getIdPlayerO,
  getIdPlayerX,
  setTurnoPlayer,
  verificarGanador,
  getStop,
  setStop,
  resetTablero,
} from "./tic_tac_toe/game.js";

import { WebSocketServer } from "ws";

// Crear un servidor WebSocket en el puerto 8080
const server = new WebSocketServer({ port: 8080 });

console.log("Servidor WebSocket escuchando en ws://localhost:8080");

// userId (string) -> WebSocket (una sola conexión por usuario)
const socketsById = new Map();

function broadcastGameState(server, tipo, payload) {
  const frame = JSON.stringify({ tipo, payload });

  for (const client of server.clients) {
    if (client.readyState !== WebSocket.OPEN) continue;
    client.send(frame);
  }
}

server.on("connection", (socket) => {
  console.log("Cliente conectado");

  //Guardando el socket en el map
  const socketId = randomUUID();
  const playerSession = {
    socketId,
    socket,
    simbolo: null,
    turno: true,
  };
  socketsById.set(socketId, playerSession);

  // Enviar un mensaje de bienvenida al cliente
  socket.send(
    JSON.stringify({
      tipo: "cargando_tablero",
      payload: cargarPartida(), // Aquí metes tu constante game
    }),
  );

  console.log("Simbolos disponibles para jugar: ", getSimbolosDisponible());
  // Escuchar mensajes del cliente
  socket.on("message", (message) => {
    const player = JSON.parse(message);

    console.log("Accion del player: ", player);

    const { circulo, cruz } = getSimbolosDisponible();

    const { tipo, payload } = JSON.parse(message);

    switch (tipo) {
      case "player":
        if (nullPlayer()) {
          if (playerSession.simbolo === getSimboloCruz() && !getIdPlayerX()) {
            setIdPlayer(playerSession.simbolo, playerSession.socketId);
            setTurnoPlayer(playerSession.socketId);
          }
          if (
            playerSession.simbolo === getSimboloCirculo() &&
            !getIdPlayerO()
          ) {
            setIdPlayer(playerSession.simbolo, playerSession.socketId);
            setTurnoPlayer(playerSession.socketId);
          }

          console.log("Usurios en Game (Id) : ", getPlayerServer());
        }

        if (
          playerSession.socketId === getTurnoPlayer() &&
          playerSession.simbolo === payload.simbolo &&
          getCasillaLibre(payload.numeroCelda) === 0 &&
          !getStop()
        ) {
          switch (payload.simbolo) {
            case "X":
              setTablero(payload.numeroCelda, getValorPlayerX());
              break;
            case "O":
              setTablero(payload.numeroCelda, getValorPlayerO());
          }
          console.log("Tablero despues de marcar: ", getTablero());

          if (verificarGanador() !== null) {
            setStop(true);
            const ganador = verificarGanador();
            broadcastGameState(server, "ganador_game", ganador);
            console.log("Ganador del juego: ", verificarGanador());
          }
          cambiarTurno();

          broadcastGameState(server, "frame_game", {
            tablero: getTablero(),
            simbolo: playerSession.simbolo,
            turno: getTurnoPlayer === playerSession.socketId,
          });
        }

        break;
      case "Elegir simbolo":
        if (
          payload.simbolo === "personaje-x" &&
          cruz &&
          !playerSession.simbolo
        ) {
          playerSession.simbolo = getSimboloCruz();
          setSimbolosDisponibles("cruz", !cruz);
          broadcastGameState(
            server,
            "actualizar_simbolos_disponibles",
            getSimbolosDisponible(),
          );
        }
        if (
          payload.simbolo === "personaje-o" &&
          circulo &&
          !playerSession.simbolo
        ) {
          playerSession.simbolo = getSimboloCirculo();
          setSimbolosDisponibles("circulo", !circulo);
          broadcastGameState(
            server,
            "actualizar_simbolos_disponibles",
            getSimbolosDisponible(),
          );
        }
        socket.send(
          JSON.stringify({
            tipo: "simbolo_jugador",
            payload: { simbolo: playerSession.simbolo },
          }),
        );
        console.log(
          "Simbolos disponibles para jugar: ",
          getSimbolosDisponible(),
        );
        break;

      case "reiniciar_game":
        for (const cliente of socketsById.values()) {
          if (cliente && Object.hasOwn(cliente, "simbolo")) {
            cliente.simbolo = null;
          }
        }
        setSimbolosDisponibles("cruz", true);
        setSimbolosDisponibles("circulo", true);
        setIdPlayer("X", null);
        setIdPlayer("O", null);
        resetTablero();
        broadcastGameState(server, "cargando_tablero", cargarPartida());

        setStop(false);
        broadcastGameState(
          server,
          "actualizar_simbolos_disponibles",
          getSimbolosDisponible(),
        );
        break;
      case "fin_partida":
        // Aquí payload ES otro JSON distinto
        mostrarGanador(payload.ganador);
        break;
    }

    // Reenviar el mensaje a todos los clientes conectados
    /*server.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(
          JSON.stringify({
            tipo: tipo,
            payload: payload,
          }),
        );
      }
    });*/
  });

  // Detectar desconexión del cliente
  socket.on("close", () => {
    console.log("Cliente desconectado");
  });
});
