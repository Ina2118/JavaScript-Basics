function fruitShop(input) {

    let fruit = input[0];
    let day = input[1];
    let number = Number(input[2]);
    let finalPrice = 0;

    switch (day) {
        case 'Monday':
        case 'Tuesday':
        case 'Wednesday':
        case 'Thursday':
        case 'Friday':
            if (fruit === 'banana') {
                finalPrice = number * 2.50;
                console.log(finalPrice.toFixed(2));
            } else if (fruit === 'apple') {
                finalPrice = number * 1.20;
                console.log(finalPrice.toFixed(2));
            } else if (fruit === 'orange') {
                finalPrice = number * 0.85;
                console.log(finalPrice.toFixed(2));
            } else if (fruit === 'grapefruit') {
                finalPrice = number * 1.45;
                console.log(finalPrice.toFixed(2));
            } else if (fruit === 'kiwi') {
                finalPrice = number * 2.70;
                console.log(finalPrice.toFixed(2));
            } else if (fruit === 'pineapple') {
                finalPrice = number * 5.50;
                console.log(finalPrice.toFixed(2));
            } else if (fruit === 'grapes') {
                finalPrice = number * 3.85;
                console.log(finalPrice.toFixed(2));
            } else {
                console.log('error');
            }
            break;
        case 'Saturday':
        case 'Sunday':
            if (fruit === 'banana') {
                finalPrice = number * 2.70;
                console.log(finalPrice.toFixed(2));
            } else if (fruit === 'apple') {
                finalPrice = number * 1.25;
                console.log(finalPrice.toFixed(2));
            } else if (fruit === 'orange') {
                finalPrice = number * 0.90;
                console.log(finalPrice.toFixed(2));
            } else if (fruit === 'grapefruit') {
                finalPrice = number * 1.60;
                console.log(finalPrice.toFixed(2));
            } else if (fruit === 'kiwi') {
                finalPrice = number * 3.00;
                console.log(finalPrice.toFixed(2));
            } else if (fruit === 'pineapple') {
                finalPrice = number * 5.60;
                console.log(finalPrice.toFixed(2));
            } else if (fruit === 'grapes') {
                finalPrice = number * 4.20;
                console.log(finalPrice.toFixed(2));
            } else {
                console.log('error');
            }
            break;

        default:
            console.log('error');
            break;
    }

}
fruitShop(["apple",
    "Tuesday",
    "2"])
