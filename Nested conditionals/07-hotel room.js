function hotelRoom(input) {
    let month = input[0];
    let overnightStays = Number(input[1]);

    let studioPrice = 0;
    let apartmentPrice = 0;

    switch (month) {
        case 'May':
        case 'October':
            studioPrice = 50;
            apartmentPrice = 65;
            if (overnightStays > 7 && overnightStays <= 14) {
                studioPrice *= 0.95;  // 5% discount
            } else if (overnightStays > 14) {
                studioPrice *= 0.70;  // 30% discount
            }
            break;

        case 'June':
        case 'September':
            studioPrice = 75.20;
            apartmentPrice = 68.70;
            if (overnightStays > 14) {
                studioPrice *= 0.80;  // 20% discount
            }
            break;

        case 'July':
        case 'August':
            studioPrice = 76;
            apartmentPrice = 77;
            break;
    }

    if (overnightStays > 14) {
        apartmentPrice *= 0.90;  // 10% discount
    }

    console.log(`Apartment: ${(apartmentPrice * overnightStays).toFixed(2)} lv.`);
    console.log(`Studio: ${(studioPrice * overnightStays).toFixed(2)} lv.`);
}
hotelRoom(["May",
    "15"])