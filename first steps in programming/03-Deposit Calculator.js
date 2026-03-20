function depositCalculator(input){

    let depositSum = Number(input[0]);
    let term = Number(input[1])/100;
    let annualInteresRate = Number(input[2]);
    let sum = depositSum + term * ((depositSum * annualInteresRate ) / 12);

console.log(sum);

}
depositCalculator(["200","3","5.7 "]);