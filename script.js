const add = function (a, b){
    return parseInt(a) + parseInt(b)
}

const substract = function(a, b){
    return +a - +b
}

const multiply = function(a, b){
    return a * b
}

const divide = function(a, b){
    return a / b
}

const operate = function(first, operator, second){
    let result 
    switch (operator){
        case "+":
            result = add(first, second)
            break;
        case "-":
            result = substract(first, second)
            break;
        case "*":
            result = multiply(first, second)
            break;
        case "/":
            result = divide(first, second)
            break;
        default:
            result: "Error"
            break
    }
    return result
}

let firstNumber = 0;
let operator;
let secondNumber = 0;

const buttons = document.querySelectorAll(".button")
buttons.forEach(value =>{
    value.addEventListener("click", function(e){
        const display = document.querySelector(".display")
        display.append(`${e.target.id} `)
    })
})

const equal = document.querySelector("#result")
equal.addEventListener("click", function(e){
    const display = document.querySelector(".display")
    const text = display.textContent
    let textArray = text.split(" ")
    firstNumber = textArray[0]
    operator = textArray[1]
    secondNumber = textArray[2]
    const operationResult = operate(firstNumber,operator, secondNumber)
    display.textContent = `${operationResult} `
})

const clear = document.querySelector("#clear")
clear.addEventListener("click", function(e){
    const display = document.querySelector(".display")
    display.textContent = ""
})
