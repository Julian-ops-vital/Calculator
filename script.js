const add = function (a, b){
    return a + b
}

const substract = function(a, b){
    return a - b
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

let firstNumber, operator, secondNumber

const buttons = document.querySelectorAll(".button")
buttons.forEach(value =>{
    value.addEventListener("click", function(e){
        const display = document.querySelector(".display")
        display.append(e.target.id)
    })
})
