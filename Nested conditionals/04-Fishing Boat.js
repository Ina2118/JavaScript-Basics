function fishingBoat(input) {
    let budget = Number(input[0]);
    let seasons = input[1];
    let fishermen = Number(input[2]);
    let rentalPrice = 0;

    switch (seasons) {
        case 'Spring': rentalPrice = 3000; break;
        case 'Summer': rentalPrice = 4200; break;
        case 'Autumn': rentalPrice = 4200; break;
        case 'Winter': rentalPrice = 2600; break;
    }

    if (fishermen <= 6) {
        rentalPrice = rentalPrice * (1 - 0.10);
    } else if (fishermen >= 7 && fishermen <= 11) {
        rentalPrice = rentalPrice * 0.85;
    } else if (fishermen > 12) {
        rentalPrice = rentalPrice * 0.75;
    }

    if (fishermen % 2 === 0 && seasons!=='Autumn'){
        rentalPrice = rentalPrice * 0.95
    }

    let difference = Math.abs(budget - rentalPrice);
    if (budget >= rentalPrice) {
        console.log(`Yes! You have ${difference.toFixed(2)} leva left.`);
    } else {
        console.log(`Not enough money! You need ${difference.toFixed(2)} leva.`);
    }

}
fishingBoat(["3600",
    "Autumn",
    "6"])



