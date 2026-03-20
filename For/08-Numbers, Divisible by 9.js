function numbersDivisibleBy9(input){

    let sum = 0;
    let start = Number(input[0]);
    let end = Number(input[1]);
    
    for (let currNum = start; currNum <= end; currNum++){
        if (currNum % 9 === 0){
            sum += currNum;
        }
    }

    console.log(`The sum: ${sum}`);

    for (let currNum = start; currNum <= end; currNum++){
        if (currNum % 9 === 0){
            console.log(currNum);
        }
    }

}
numbersDivisibleBy9(['100', '200'])