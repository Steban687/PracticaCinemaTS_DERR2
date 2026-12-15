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
  ]

   console.log('Seats iniciales', Initialseats); 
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
   console.log('Seats actualizados', UpdateSeatsResult);  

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
   const SeatsNomenlatureResult = SeatsNomenlature(Initialseats, Ocupatedseats);
   console.log('Seats nomenclature', SeatsNomenlatureResult);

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

const asientosConCoordenadas = agregarCoordenadas(SeatsNomenlatureResult);
console.table(asientosConCoordenadas);