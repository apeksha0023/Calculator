const buttons = document.querySelectorAll(".button");
const input = document.getElementById("input");
const equal = document.getElementById("equal");
const clearBtn = document.getElementById("clear");
const eraseBtn = document.getElementById("erase");

window.onload = () => {
  input.value = "";
};


buttons.forEach(btn => {
  btn.addEventListener("click", (e) => {
    const value = btn.getAttribute("data-number"); 
    if (!value) return;

    if (value === "AC") {
      input.value = "";
      return;
    }
    if (value === "DEL") {
      input.value = input.value.slice(0, -1);
      return;
    }

    
    input.value += value;
  });
});

function factorial(n) {
  if (!Number.isFinite(n) || n < 0) return NaN;
  n = Math.floor(n);
  if (n === 0 || n === 1) return 1;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}


function prepareExpression(expr) {
  expr = expr.replace(/\s+/g, "");

 
  expr = expr
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/—/g, "-") 
    .replace(/\u221A/g, "√"); 

  
  expr = expr.replaceAll("sin(", "Math.sin(")
             .replaceAll("cos(", "Math.cos(")
             .replaceAll("tan(", "Math.tan(");


  expr = expr.replaceAll("^2", "**2").replaceAll("^3", "**3");

  expr = expr.replaceAll("√(", "Math.sqrt(").replaceAll("∛(", "Math.cbrt(");


  expr = expr.replace(/(\d+)!/g, (_, n) => `(${factorial(Number(n))})`);

  
  expr = expr.replace(/\(([^()]+)\)!/g, (m, inner) => {
   
    try {
      
      let innerSafe = inner
        .replaceAll("×", "*")
        .replaceAll("÷", "/")
        .replaceAll("^2", "**2")
        .replaceAll("^3", "**3")
        .replaceAll("√(", "Math.sqrt(")
        .replaceAll("∛(", "Math.cbrt(")
        .replaceAll("sin(", "Math.sin(")
        .replaceAll("cos(", "Math.cos(")
        .replaceAll("tan(", "Math.tan(");

      let val = Function(`return (${innerSafe})`)();
      if (typeof val === "number" && Number.isFinite(val)) {
        return `(${factorial(Math.floor(val))})`;
      } else{
        return `(${inner})!`;
      }
    } catch (err) {
      return `(${inner})!`;
    }
  });

  return expr;
}

equal.addEventListener("click", () => {
  let expr = input.value.trim();
  if (!expr) {
    input.value = "";
    return;
  }

  try {
    const prepared = prepareExpression(expr);

    const allowed = /^[0-9+\-*/().,Mathsintacrgceqlbfr]+$/i;
    
    let result = Function(`return (${prepared})`)();

   
    if (typeof result !== "number" || !Number.isFinite(result)) {
      throw new Error("Invalid result");
    }

    input.value = Number.isInteger(result) ? String(result) : parseFloat(result.toFixed(6)).toString();
  } catch (err) {
    console.error("Calculation error:", err, "original input:", input.value);
    input.value = "Error";
  }
});

// keyboard support 
document.addEventListener("keydown", (e) => {
  const key = e.key;
  const allowedKeys = "0123456789+-*/().";
  if (allowedKeys.includes(key)) {
    input.value += key;
  } else if (key === "Enter") {
    equal.click();
  } else if (key === "Backspace") {
    input.value = input.value.slice(0, -1);
  } else if (key === "Escape") {
    input.value = "";
  }
});
 