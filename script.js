const add = function (a, b){
    return (a + b)
}

const substract = function(a, b){
    return a - b
}

const multiply = function(a, b){
    return (a * b)
}

const divide = function(a, b){
    if (b == 0){
        return "ERROR"
    }else{
        return (a / b)
    }
}

const operate = function(firstNum, operator, secondNum){
    let result 
    firstNum = Number(firstNum)
    secondNum = Number(secondNum)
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
    if(result % 1 !== 0){
        result = result.toFixed(5)
    }
    return result
}

//Remove the highlight of previous operator selected
const restartOperatorBackground = function(){
    const operatorButtons = document.querySelectorAll(".button-operator")
    operatorButtons.forEach(value =>{
        value.classList.remove("selected")
    })
}

const display = document.querySelector(".display")
let typedNumber = "";
let operator;
let storedNumber = "";
let isANumberStored = false

//Set listener in button so it can be displayed
const numberButtons = document.querySelectorAll(".button-number")
numberButtons.forEach(value =>{
    value.addEventListener("click", function(e){
        if(!isANumberStored){
            //Saves the typed number in variable
            typedNumber +=`${e.target.id}`
            restartOperatorBackground()
        }else{
            display.textContent = ""
            typedNumber = ""
            typedNumber +=`${e.target.id}`
            isANumberStored = false
        }

        //Shows the typed number in the display
        display.append(`${e.target.id}`)

    })
})

const operatorButtons = document.querySelectorAll(".button-operator")
operatorButtons.forEach(value =>{
    value.addEventListener("click", function(e){
        restartOperatorBackground()
        
        //Saves the operator in the variable
        operator = e.target.id
        storedNumber = typedNumber
        isANumberStored = true

        //Highlight the current operator selected
        value.classList.toggle("selected")
    })
})


//Set listener in equal button to realize the operation
const equal = document.querySelector("#result")
equal.addEventListener("click", function(){
    restartOperatorBackground()
    //Realize the operation
    const operationResult = operate(storedNumber,operator, typedNumber)
    //Shows the result
    display.textContent = `${operationResult}`
    //Saves variables
    typedNumber = operationResult
    isANumberStored = true
})

//Set listener in clear button to clear the display
const clear = document.querySelector("#clear")
clear.addEventListener("click", function(){
    const display = document.querySelector(".display")
    //Clear the display
    display.textContent = ""

    //Clear all the variables(numbers)
    typedNumber = ""
    storedNumber = ""

    restartOperatorBackground()
})
