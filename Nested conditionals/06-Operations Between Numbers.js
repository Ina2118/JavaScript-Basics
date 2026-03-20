function operationsBetweenNumbers(input) {
    let num1 = Number(input[0]);
    let num2 = Number(input[1]);
    let operator = input[2];
    let result = 0;

    switch (operator) {
        case '+': result = num1 + num2; break;
        case '-': result = num1 - num2; break;
        case '*': result = num1 * num2; break;
        case '/':
            if (num2 === 0) {
                result = `Cannot divide ${num1} by zero`
            } else {
                result = (num1 / num2).toFixed(2);
            }
            break;
        case '%':
            if (num2 === 0) {
                result = `Cannot divide ${num1} by zero`
            } else {
                result = num1 % num2;
            }
            break;
    }

    if (operator === "+" || operator === "-" || operator === "*") {
        if (result % 2 === 0) {
            result = result + " - even";
        } else {
            result = result + " - odd";
        }
    }

    if ((operator === '/' || operator === '%') && num2 === 0) {
        console.log(result);
    } else {
        console.log(`${num1} ${operator} ${num2} = ${result}`);
    }


}
operationsBetweenNumbers(["123",
    "12",
    "/"])
    
    
