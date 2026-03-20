function multiplication (input){
    let num = Number(input[0]);
    let firstDigit = num % 10;         
    let secondDigit = Math.floor((num / 10) % 10); 
    let thirdDigit = Math.floor(num / 100);  
    

    if (firstDigit !== 0 && secondDigit !== 0 && thirdDigit !== 0) {
        for (let x = 1; x <= firstDigit; x++) {
            for (let y = 1; y <= secondDigit; y++) {
                for (let z = 1; z <= thirdDigit; z++) {
                    let product = x * y * z;
                    console.log(`${x} * ${y} * ${z} = ${product};`);
                }
            }
        }
    } 
    }


multiplication(["222"])