if (typeof document !== "undefined") {
 import("./style.css").then(() => {
  const app = document.querySelector<HTMLParagraphElement>("#app");
  if (app) {
    app.textContent = "If you can see this, Tailwind is working.";
  }
  });
}

 console.log("Hello from src/main.ts");

export {}; 

const Initialseat = 0;
const Ocupatedseat= 1;
const TotalDisponibleseats = 80;  

console.log('Initialseat',Initialseat);
console.log('Ocupatedseat',Ocupatedseat);  

    const Initialseats = [  
      
      [0,0,0,0,0,0,0,0,0,0], // Row 0
      [0,0,0,0,0,0,0,0,0,0], // Row 1
      [0,0,0,0,0,0,0,0,0,0], // Row 2       
      [0,0,0,0,0,0,0,0,0,0], // Row 3
      [0,0,0,0,0,0,0,0,0,0], // Row 4
      [0,0,0,0,0,0,0,0,0,0], // Row 5
      [0,0,0,0,0,0,0,0,0,0], // Row 6
      [0,0,0,0,0,0,0,0,0,0]  // Row 7
    ];

    const Ocupatedseats = [
      
      [1,4,5,8],            // Row 0
      [0,3,6,7,9],          // Row 1
      [2,4,8],              // Row 2
      [1,5,6,9],            // Row 3
      [0,3,4,7],            // Row 4
      [2,5,8,9],            // Row 5
      [1,4,6,],             // Row 6
      [0,3,7,8]             // Row 7
  ];

      console.log('Initialseats', Initialseats);
      console.log('Seats ocupados', Ocupatedseats);

   const UpdateSeats = (
    Initialseats: number[][], 
    Ocupatedseats: number[][]
   ): number[][] => {
    return Initialseats.map((row, rowIndex) =>
      row.map((seat, seatIndex) =>
        Ocupatedseats[rowIndex].includes(seatIndex) ? 1 : seat
      )
    );
   };
 
   const UpdateSeatsResult = UpdateSeats(Initialseats, Ocupatedseats);

   const SeatsNomenlature = (
     Initialseats: number[][],
     Ocupatedseats: number[][]
   ): string[][] => {
     return Initialseats.map((row, rowIndex) =>
       row.map((seat, seatIndex) =>
         Ocupatedseats[rowIndex].includes(seatIndex) ? "X" : "L"
       )
     );
   };
   const AddcoordenatesSeats = SeatsNomenlature(Initialseats, Ocupatedseats);

const agregarCoordenadas = (matriz: string[][]): string[][] => {
  const columnas = Array.from(
    { length: matriz[0]?.length ?? 0 },
    (_valor, indice) => String(indice + 1)
  );

  const filas = matriz.map((fila, indice) => [
    String.fromCharCode(65 + indice),
    ...fila
  ]);

  return [["", ...columnas], ...filas];
};

const mostrarMatrizComoTabla = (
  matriz: (number | string)[][],
  titulo: string
): void => {
  const matrizComoTexto = matriz.map((fila) => fila.map(String));
  const tablaOrdenada = agregarCoordenadas(matrizComoTexto);

  console.log(titulo);
  console.table(tablaOrdenada);
};

const reservarAsiento = (
  asientos: number[][],
  fila: number,
  columna: number
): number[][] => {
  return asientos.map((asientosFila, indiceFila) =>
    asientosFila.map((asiento, indiceColumna) =>
      indiceFila === fila && indiceColumna === columna ? 1 : asiento
  
    )
  );
};

const cancelarReserva = (
  asientos: number[][],
  fila: number,
  columna: number
): number[][] => {
  return asientos.map((asientosFila, indiceFila) =>
    asientosFila.map((asiento, indiceColumna) =>
      indiceFila === fila && indiceColumna === columna ? 0 : asiento
    )
  );
};


// Ejemplo de uso:
const asientosReservados = reservarAsiento(Initialseats, 3, 3);

console.log("Asientos con reserva", asientosReservados);

const matrizParaValidar = UpdateSeats(Initialseats, Ocupatedseats);
const filaAReservar = "I".charCodeAt(0) - 65; // H
const columnaAReservar = 11; // Asiento 7
const asientoAValidar = matrizParaValidar[filaAReservar]?.[columnaAReservar];
const cancelación = cancelarReserva(matrizParaValidar, filaAReservar, columnaAReservar);
const reservaValidada = reservarAsiento(
  matrizParaValidar,
  filaAReservar,
  columnaAReservar
);

console.log("Reserva validada", reservaValidada);
console.log("Cancelación de reserva", cancelación);

mostrarMatrizComoTabla(Initialseats, "Seats iniciales");
mostrarMatrizComoTabla(Ocupatedseats, "Seats ocupados");
mostrarMatrizComoTabla(AddcoordenatesSeats, "Seats nomenclature");
mostrarMatrizComoTabla(UpdateSeatsResult, "Seats actualizados");
mostrarMatrizComoTabla(asientosReservados, "Asientos con reserva");
mostrarMatrizComoTabla(reservaValidada, "Reserva validada");
mostrarMatrizComoTabla(cancelación, "Cancelación de reserva");  


// Copiado de Slack

if (typeof document !== "undefined") {
  const contenedor = document.querySelector<HTMLDivElement>("#sala");
  const mensaje = document.querySelector<HTMLParagraphElement>("#mensaje");
  const asientosDisponibles = document.querySelector<HTMLElement>(
    "#asientos-disponibles"
  );
  const asientosOcupados = document.querySelector<HTMLElement>(
    "#asientos-ocupados"
  );
  let sala = UpdateSeats(Initialseats, Ocupatedseats);

  const actualizarContadores = (): void => {
    const asientosOcupadosTotal = sala
      .flat()
      .filter((asiento) => asiento === Ocupatedseat).length;
    const asientosDisponiblesTotal = TotalDisponibleseats - asientosOcupadosTotal;

    if (asientosDisponibles) {
      asientosDisponibles.textContent =
        `Asientos disponibles: ${asientosDisponiblesTotal}`;
    }

    if (asientosOcupados) {
      asientosOcupados.textContent =
        `Asientos ocupados: ${asientosOcupadosTotal}`;
    }
  };

  const crearEtiqueta = (texto: string): HTMLSpanElement => {
    const etiqueta = document.createElement("span");
    etiqueta.textContent = texto;
    etiqueta.className = "self-center font-semibold";
    return etiqueta;
  };

  const pintarSala = (): void => {
    if (!contenedor) return;
    contenedor.replaceChildren();

    contenedor.append(crearEtiqueta(""));
    sala[0]?.forEach((_, c) =>
      contenedor.append(crearEtiqueta(String(c + 1)))
    );

    sala.forEach((fila, f) => {
      const letra = String.fromCharCode(65 + f);
      contenedor.append(crearEtiqueta(letra));

      fila.forEach((asiento, c) => {
        const ocupado = asiento === 1;
        const cancelado = asiento === 2;
        const boton = document.createElement("button");

        boton.type = "button";
        boton.textContent = ocupado ? "X" : cancelado ? "C" : "L";
        boton.disabled = false;
        boton.ariaLabel =
          `Asiento ${letra}${c + 1}, ` +
          `${ocupado ? "ocupado" : cancelado ? "cancelado" : "libre"}`;
        boton.className = ocupado
          ? "aspect-square rounded bg-slate-300 text-slate-500"
          : cancelado
            ? "aspect-square rounded bg-yellow-300 text-yellow-800"
            : "aspect-square cursor-pointer rounded bg-emerald-500 text-white hover:bg-emerald-700";

        boton.addEventListener("click", () => {
          if (ocupado) {
            return;
          }

          sala = reservarAsiento(sala, f, c);

          const puestosDisponibles: string[] = [];
          const puestoIzquierdo = sala[f]?.[c - 1];
          const puestoDerecho = sala[f]?.[c + 1];

          if (puestoIzquierdo === 0) {
            puestosDisponibles.push(`${letra}${c}`);
          }

          if (puestoDerecho === 0) {
            puestosDisponibles.push(`${letra}${c + 2}`);
          }

          if (mensaje) {
            const mensajeReserva =
              `Reservaste el asiento ${letra}${c + 1}.`;

            if (puestosDisponibles.length === 1) {
              mensaje.textContent =
                `${mensajeReserva} El puesto contiguo ` +
                `${puestosDisponibles[0]} está disponible.`;

            } else if (puestosDisponibles.length === 2) {
              mensaje.textContent =
                `${mensajeReserva} Los puestos contiguos ` +
                `${puestosDisponibles[0]} y ${puestosDisponibles[1]} ` +
                "están disponibles.";
            } else {
              mensaje.textContent =
                `${mensajeReserva} No hay puestos contiguos disponibles.`;
            }
          }

          pintarSala();
          actualizarContadores();
        });

        boton.addEventListener("dblclick", () => {
          sala = cancelarReserva(sala, f, c);

          if (mensaje) {
            mensaje.textContent =
              `Liberaste el asiento ${letra}${c + 1}.`;
          }

          pintarSala();
          actualizarContadores();
        });

        contenedor.append(boton);
      });
    });
  };

  pintarSala();
  actualizarContadores();
}