function cinemaTicket(input) {

    let day = input[0];
    tiketPrice = 0;

    if (day === 'Monday' || day === 'Tuesday' || day === 'Friday') {
        tiketPrice = 12;
    } else if (day === 'Wednesday' || day === 'Thursday') {
        tiketPrice = 14;
    } else if (day === 'Saturday' || day === 'Sunday') {
        tiketPrice = 16;
    }
    console.log(tiketPrice);
}
cinemaTicket(["Sunday"])