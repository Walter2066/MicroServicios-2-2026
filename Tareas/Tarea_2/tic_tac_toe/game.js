const game = {
  //tablero: [0, 1, -1, -1, 0, 1, 1, -1, 0],
  tablero: [0, 0, 0, 0, 0, 0, 0, 0, 0],

  turnoPlayer: null,

  gameStop: false,

  playersId: {
    cruz: null,
    circulo: null,
  },

  players: {
    cruz: 1,
    circulo: -1,
  },

  simbolo: {
    cruz: "X",
    circulo: "O",
  },

  simbolosDisponibles: {
    cruz: true,
    circulo: true,
  },
};

const lineasGanadoras = [
  [0, 1, 2], // filas
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6], // columnas
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8], // diagonales
  [2, 4, 6],
];

export function verificarGanador() {
  for (const [a, b, c] of lineasGanadoras) {
    const suma = game.tablero[a] + game.tablero[b] + game.tablero[c];

    if (suma === 3) {
      return { ganador: game.simbolo.cruz, linea: [a, b, c] };
    }

    if (suma === -3) {
      return { ganador: game.simbolo.circulo, linea: [a, b, c] };
    }
  }

  const hayEmpate = !game.tablero.includes(0);
  if (hayEmpate) {
    return { ganador: "empate", linea: null };
  }
  return null;
}

export function resetTablero() {
  game.tablero.fill(0);
}

export function getStop() {
  return game.gameStop;
}
export function setStop(valor) {
  return (game.gameStop = valor);
}

export function cargarPartida() {
  const { tablero, simbolosDisponibles } = game;
  return {
    tablero,
    simbolo: null,
    simbolosDisponibles,
  };
}

export function getTablero() {
  return game.tablero;
}

export function getValorPlayerX() {
  return game.players.cruz;
}
export function getValorPlayerO() {
  return game.players.circulo;
}

export function getCasillaLibre(numeroCelda) {
  return game.tablero[numeroCelda];
}

export function setTablero(numeroCelda, valorNuevo) {
  game.tablero[numeroCelda] = valorNuevo;
}

export function getSimboloCruz() {
  return game.simbolo.cruz;
}
export function getSimboloCirculo() {
  return game.simbolo.circulo;
}

export function setSimbolosDisponibles(jugador, estado) {
  game.simbolosDisponibles[jugador] = estado;
}

export function getSimbolosDisponible() {
  const { cruz, circulo } = game.simbolosDisponibles;
  return { cruz, circulo };
}

export function setIdPlayer(simbolo, id) {
  if (simbolo === "X") {
    game.playersId.cruz = id;
  }

  if (simbolo === "O") {
    game.playersId.circulo = id;
  }
}

export function setTurnoPlayer(id) {
  game.turnoPlayer = id;
}

export function getTurnoPlayer() {
  return game.turnoPlayer;
}

export function getPlayerServer() {
  return game.playersId;
}

export function getIdPlayerX() {
  return game.playersId.cruz;
}
export function getIdPlayerO() {
  return game.playersId.circulo;
}

export function nullPlayer() {
  return game.playersId.circulo === null || game.playersId.cruz === null;
}
export function cambiarTurno() {
  if (game.playersId.cruz === game.turnoPlayer) {
    game.turnoPlayer = game.playersId.circulo;
  } else {
    game.turnoPlayer = game.playersId.cruz;
  }
}
