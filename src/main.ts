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

   //Initialseats[0][1] = 1;
   console.log('Seats iniciales', Initialseats); 
   console.log('Seats ocupados', Ocupatedseats);

   const initialState = () => {
     Ocupatedseats.forEach((row, rowindex) => {
      console.log('Fila', row);
      console.log('Indice de la Fila', rowindex);
      row.forEach((seatindex) => {
        Initialseats[rowindex][seatindex] = 1;
      console.log('Indice del Asiento', seatindex);
      
    });
      
    });
   };

  initialState();

  console.log('Seats actualizados', Initialseats); 
//export {}; 