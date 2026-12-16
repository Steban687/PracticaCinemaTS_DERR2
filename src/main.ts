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

// Ejemplo de uso:
const asientosReservados = reservarAsiento(Initialseats, 3, 3);

console.log("Asientos con reserva", asientosReservados);

const matrizParaValidar = UpdateSeats(Initialseats, Ocupatedseats);
const filaAReservar = "I".charCodeAt(0) - 65; // H
const columnaAReservar = 11; // Asiento 7
const asientoAValidar = matrizParaValidar[filaAReservar]?.[columnaAReservar];

if (asientoAValidar === 1) {
  throw new RangeError("La fila o columna indicada no existe.");
}

if (asientoAValidar === Ocupatedseat) {
  throw new Error(
    `El asiento ya está ocupado y no puede reservarse.`
  );
}

const reservaValidada = reservarAsiento(
  matrizParaValidar,
  filaAReservar,
  columnaAReservar
);

console.log("Reserva validada", reservaValidada);

mostrarMatrizComoTabla(Initialseats, "Seats iniciales");
mostrarMatrizComoTabla(Ocupatedseats, "Seats ocupados");
mostrarMatrizComoTabla(AddcoordenatesSeats, "Seats nomenclature");
mostrarMatrizComoTabla(UpdateSeatsResult, "Seats actualizados");
mostrarMatrizComoTabla(asientosReservados, "Asientos con reserva");
mostrarMatrizComoTabla(reservaValidada, "Reserva validada");




