function sum (input){
    let index = 0;
    let currentElement = input[index++];

    let sumOfPrimeNum = 0;
    let sumOfNonPrimeNumber = 0;

    while (currentElement !== 'stop') {
        let currNumber = Number(currentElement);
        let isNonPrime = false;

        if(currNumber < 0){
            console.log(`Number is negative.`);
            currentElement = input[index++]; 
            continue;
            
        }

        for(let i =2; i < currNumber; i++){
            if(currNumber % i === 0){
                isNonPrime =  true;
                break;

            }
        }


        if(isNonPrime){
            sumOfNonPrimeNumber += currNumber;

        }else{
            sumOfPrimeNum += currNumber;
        }
        

        currentElement = input[index++];

        
    }
console.log(`Sum of all prime numbers is: ${sumOfPrimeNum}`);
console.log(`Sum of all non prime numbers is: ${sumOfNonPrimeNumber}`);


}
sum(["3",
    "9",
    "0",
    "7",
    "19",
    "4",
    "stop"])
    
    
    