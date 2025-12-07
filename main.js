const container = document.getElementById("container");
const newGridBtn = document.getElementById("new-grid-btn");

createGrid(16); 

function createGrid(size) {
    container.innerHTML = ""; 

    const squareSize = 480 / size; 

    for (let i = 0; i < size * size; i++) {
        const square = document.createElement("div");
        square.classList.add("square");

   
        square.style.width = `${squareSize}px`;
        square.style.height = `${squareSize}px`;

       
        square.addEventListener("mouseenter", () => {
            square.style.backgroundColor = "black";
        });
        colorBtn.addEventListener("click",()=>{
            square.addEventListener("mouseenter",()=>{
                let r=Math.floor(Math.random()*256);
                let g=Math.floor(Math.random()*256);
                let b=Math.floor(Math.random()*256);
                square.style.backgroundColor=`rgb(${r},${g},${b})`;
    });
});
        black.addEventListener("click",()=>{
            square.addEventListener("mouseenter",()=>{
                square.style.backgroundColor = "black";
            });
        });
       
        container.appendChild(square);
    }
}



newGridBtn.addEventListener("click", () => {
    let userInput = prompt("How many squares per side? (Max: 100)");

    if (userInput === null) return; // Cancel

    userInput = parseInt(userInput);

    if (isNaN(userInput) || userInput < 1 || userInput > 100) {
        alert("Please enter a number between 1 and 100.");
    } else {
        createGrid(userInput);
    }
});
