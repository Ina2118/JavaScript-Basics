function cinema(input) {

    let movie = input[0];
    let rows = Number(input[1]);
    let colums = Number(input[2]);
    let income = 0;

    switch (movie) {
        case 'Premiere':
            income = rows * colums * 12.0;
            break;
        case 'Normal':
            income = rows * colums * 7.50;
            break;
        case 'Discount':
            income = rows * colums * 5.00;
            break;
    }
    console.log(`${income.toFixed(2)} leva`);
}
cinema(["Normal",
    "21",
    "13"])
    
    



