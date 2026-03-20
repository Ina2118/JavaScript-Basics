function cinemaTicket(input) {

    let day = input[0];
    tiketPrice = 0;

    switch (day) {
        case 'Monday':
        case 'Tuesday':
        case 'Friday':
            tiketPrice = 12;
            break;
        case 'Wednesday':
        case 'Thursday':
            tiketPrice = 14;
            break;
        default:
            tiketPrice = 16;
            break;
    }
    console.log(tiketPrice);
}
cinemaTicket(["Wednesday"])