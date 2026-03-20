function cinema(input) {
    let index = 0;
    let currentElement = input[index++];

    let studentTickets = 0;
    let standarTiket = 0;
    let kidsTiket = 0;
    let ticketCounter = 0;

    while (currentElement !== "Finish") {
        let movieName = currentElement;
        let freeSeats = Number(input[index++]);
        let ticketType = input[index++];

        let ticketCounter = 0;
        let initialSeats = freeSeats;

        while (ticketType !== "End") {
            freeSeats--;
            ticketCounter++;


            switch (ticketType) {
                case 'student': studentTickets++; break;
                case 'standard': standarTiket++; break;
                case 'kid': kidsTiket++; break;
            }

            if (freeSeats <= 0) {
                break;
            }
            ticketType = input[index++];
        }

        console.log(`${movieName} - ${(ticketCounter / initialSeats * 100).toFixed(2)}% full.`);


        currentElement = input[index++];

    }
    let totalSoldTikets = standarTiket + kidsTiket + studentTickets;

    console.log(`Total tickets: ${totalSoldTikets}`);
    console.log(`${(studentTickets / totalSoldTikets * 100).toFixed(2)}% student tickets.`);
    console.log(`${(standarTiket / totalSoldTikets * 100).toFixed(2)}% standard tickets.`);
    console.log(`${(kidsTiket / totalSoldTikets * 100).toFixed(2)}% kids tickets.`);
}
cinema(["The Matrix",
"20",
"student",
"standard",
"kid",
"kid",
"student",
"student",
"standard",
"student",
"End",
"The Green Mile",
"17",
"student",
"standard",
"standard",
"student",
"standard",
"student",
"End",
"Amadeus",
"3",
"standard",
"standard",
"standard",
"Finish"])

