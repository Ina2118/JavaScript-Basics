function repating(input){

    let nylon = Number(input[0]);
    let paint = Number(input[1]);
    let thinner = Number(input[2]);
    let workHours = Number(input[3]);

    let nylonPrice = 1.50;
    let paintPrice = 14.50;
    let thinnerPrice = 5;
    let bagsPrice = 0.40;

    paint = paint + paint * 0.10;
    nylon = nylon + 2;
    
    let totalNylonPrice = nylon * nylonPrice;
    let totalPaintPrice = paint * paintPrice;
    let totalThinnerPrice = thinner * thinnerPrice;

    let materialsPrice = totalNylonPrice + totalPaintPrice + totalThinnerPrice + bagsPrice;
    let workerPricePerHour = materialsPrice * 0.30;
    let totalWorkersExpenses = workerPricePerHour * workHours;

    let expenses = materialsPrice + totalWorkersExpenses;

    console.log(expenses);


}
repating(["10 ","11 ","4 ","8 "]);