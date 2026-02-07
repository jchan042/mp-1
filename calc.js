// Functions for each button

// Addition
function addition(){
    const a = Number(document.getElementById("first-number").value);
    const b = Number(document.getElementById("second-number").value);
    const result = a + b;

    helper(result);
    document.getElementById("output").innerHTML = String(result);
}

// Subtraction
function subtract(){
    const a = Number(document.getElementById("first-number").value);
    const b = Number(document.getElementById("second-number").value);
    const result = a - b;

    helper(result);
    document.getElementById("output").innerHTML = String(result);
}

// Multiplication
function multiply(){
    const a = Number(document.getElementById("first-number").value);
    const b = Number(document.getElementById("second-number").value);
    const result = a * b;

    helper(result);
    document.getElementById("output").innerHTML = String(result);
}

// Division
function divide(){
    const a = Number(document.getElementById("first-number").value);
    const b = Number(document.getElementById("second-number").value);
    const result = a / b;

    helper(result);
    document.getElementById("output").innerHTML = String(result);
}

// Exponential
function power(){
    const a = Number(document.getElementById("first-number").value);
    const b = Number(document.getElementById("second-number").value);

    let result = 1 // not const because mutable
    for (let i = 0; i < b; i++){
        result *= a
    }

    helper(result);
    document.getElementById("output").innerHTML = String(result);
}

// Clear
function clearInput(){
    document.getElementById("first-number").value = "";
    document.getElementById("second-number").value = "";
    document.getElementById("output").innerHTML = "";
}

// Helper Function for Color of Result
function helper(result){
    if (result < 0){
        document.getElementById("output").style.color="red";
    }
    else {
        document.getElementById("output").style.color="black";
    }
}