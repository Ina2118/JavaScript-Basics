function newHouse(input) {

    let flower = input[0];
    let numberOfFlowers = Number(input[1]);
    let budget = Number(input[2]);
    let flowerPrice = 0;
    let finalPrice = 0;


    switch (flower) {
        case 'Roses': flowerPrice = 5; break;
        case 'Dahlias': flowerPrice = 3.80; break;
        case 'Tulips': flowerPrice = 2.80; break;
        case 'Narcissus': flowerPrice = 3; break;
        case 'Gladiolus': flowerPrice = 2.50; break;
    }

    finalPrice = flowerPrice * numberOfFlowers;

    if (numberOfFlowers > 80 && flower === 'Roses') {
        finalPrice = finalPrice - finalPrice * 0.10;
    } else if (numberOfFlowers > 90 && flower === 'Dahlias') {
        finalPrice = finalPrice - finalPrice * 0.15;
    } else if (numberOfFlowers > 80 && flower === 'Tulips') {
        finalPrice = finalPrice - finalPrice * 0.15;
    } else if (numberOfFlowers < 120 && flower === 'Narcissus') {
        finalPrice = finalPrice + finalPrice * 0.15;
    } else if (numberOfFlowers < 80 && flower === 'Gladiolus') {
        finalPrice = finalPrice + finalPrice * 0.20;
    }


    if (budget >= finalPrice) {
        console.log(`Hey, you have a great garden with ${numberOfFlowers} ${flower} and ${(budget - finalPrice).toFixed(2)} leva left.`);
    } else if (budget < finalPrice){
        console.log(`Not enough money, you need ${(finalPrice - budget).toFixed(2)} leva more.`);
    }
}
newHouse(["Roses",
    "119",
    "360"])