const screen = document.getElementById("screen");
const buttons = document.querySelectorAll(".btn");

let expression = "";

// ==========================
// UPDATE SCREEN
// ==========================
function updateScreen() {

  if(expression === ""){
    screen.textContent = "0";
  } else {
    screen.textContent = expression;
  }

}

// ==========================
// CALCULATE
// ==========================
function calculate() {

  try{
    expression = eval(expression).toString();
    screen.textContent = expression;
  }
  catch{
    screen.textContent = "ERROR";
    expression = "";
  }

}

// ==========================
// BUTTON CLICK
// ==========================
buttons.forEach(button => {

  button.addEventListener("click", () => {

    const value = button.textContent;

    handleInput(value);

  });

});

// ==========================
// KEYBOARD SUPPORT
// ==========================
document.addEventListener("keydown", (event) => {

  const key = event.key;

  // angka & operator
  const allowedKeys = [
    "0","1","2","3","4","5","6","7","8","9",
    "+","-","*","/","(",")",".","c"
  ];

  if(allowedKeys.includes(key)){
    expression += key;
    updateScreen();
  }

  // ENTER = hitung
  if(key === "Enter"){
    calculate();
  }

  // BACKSPACE = hapus 1 karakter
  if(key === "Backspace"){
    expression = expression.slice(0, -1);
    updateScreen();
  }

  // c = clear
  if(key === "c"){
    expression = "";
    updateScreen();
  }

});

// ==========================
// HANDLE INPUT
// ==========================
function handleInput(value){

  if(value === "C"){
    expression = "";
    updateScreen();
    return;
  }

  if(value === "="){
    calculate();
    return;
  }

  expression += value;
  updateScreen();

}