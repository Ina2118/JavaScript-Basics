function skiTrip(input) {
    let day = Number(input[0]);
    let room = input[1];
    let grade = input[2];


    let finalPrice = 0;
    let priceForNight = 0;
    let totalPrice = 0;
    let discount = 0;
    let nights = 0;

    switch (room) {
        case 'room for one person':
            priceForNight = 18;
            nights = day - 1;
            finalPrice = priceForNight * nights;
            totalPrice = finalPrice;
            break;
        case 'apartment':
            priceForNight = 25;
            nights = day - 1;
            if (nights < 10) {
                finalPrice = (priceForNight * nights);
                discount = finalPrice * 0.30;
                totalPrice = finalPrice - discount;
            } else if (nights >= 10 || nights <= 15) {
                finalPrice = (priceForNight * nights);
                discount = finalPrice  * 0.35;
                totalPrice = finalPrice - discount;
            } else if (nights > 15) {
                finalPrice = (priceForNight * nights);
                discount = finalPrice  * 0.50;
                totalPrice = finalPrice - discount;
            }
            break;
        case 'president apartment':
            priceForNight = 35;
            nights = day - 1;
            if (nights < 10) {
                finalPrice = (priceForNight * nights);
                discount = finalPrice * 0.10;
                totalPrice = finalPrice - discount;
            } else if (nights <= 10 || nights <= 15) {
                finalPrice = (priceForNight * nights);
                discount = finalPrice  * 0.15;
                totalPrice = finalPrice - discount;
            } else if (nights > 15) {
                finalPrice = (priceForNight * nights);
                discount = finalPrice * 0.20;
                totalPrice = finalPrice - discount;
            }

            break;
    }

    if (grade === 'positive') {
        totalPrice = totalPrice + (totalPrice * 0.25); 
    } else {
        totalPrice = totalPrice - (totalPrice * 0.10);
    }

console.log(totalPrice .toFixed(2));



}
skiTrip
(['8',
"president apartment",
"negative" ]) 