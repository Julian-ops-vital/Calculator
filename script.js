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

const operate = function(firstNum, operator, secondNum){
    let result 
    switch (operator){
        case "+":
            result = add(firstNum, secondNum)
            break;
        case "-":
            result = substract(firstNum, secondNum)
            break;
        case "*":
            result = multiply(firstNum, secondNum)
            break;
        case "/":
            result = divide(firstNum, secondNum)
            break;
        default:
            result: "Error"
            break
    }
    return result
}

let firstNumber = "";
let operator;
let secondNumber = "";

//Set listener in button so it can be displayed
const buttons = document.querySelectorAll(".button")
buttons.forEach(value =>{
    value.addEventListener("click", function(e){
        const display = document.querySelector(".display")
        display.append(`${e.target.id}`)
    })
}).'

//Set listener in equal button to realize the operation
const equal = document.querySelector("#result")
equal.addEventListener("click", function(){
    const display = document.querySelector(".display")
    const text = display.textContent
    let textArray = text.split(/[\-\+\*\/]/)
    let symbolArray = text.split(/[0-9.]/).filter(item => item.length > 0)
    firstNumber = textArray[0]
    secondNumber = textArray[1]
    operator = symbolArray[0]
    const operationResult = operate(firstNumber,operator, secondNumber)
    display.textContent = `${operationResult}`
})

//Set listener in clear button to clear the display
const clear = document.querySelector("#clear")
clear.addEventListener("click", function(){
    const display = document.querySelector(".display")
    display.textContent = ""
})
