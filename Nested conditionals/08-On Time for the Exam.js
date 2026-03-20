function onTime(input) {

    let hour = Number(input[0]);
    let minutes = Number(input[1]);
    let hourOfArrival = Number(input[2]);
    let minuteOfArrival = Number(input[3]);

    let totalExamTime = hour * 60 + minutes;
    let totalArrivalTime = hourOfArrival * 60 + minuteOfArrival;

    let totalDiffTime = Math.abs(totalExamTime - totalArrivalTime);
    let diffHour = Math.floor(totalDiffTime / 60);
    let diffMin = totalDiffTime % 60;

    if (totalExamTime === totalArrivalTime) {
        console.log('On time');
    } else if (totalExamTime < totalArrivalTime) {
        console.log('Late');

        if (totalDiffTime < 60) {
            console.log(`${totalDiffTime} minutes after the start`);
        } else {
            if (diffMin < 10) {
                console.log(`${diffHour}:0${diffMin} hours after the start`);
            } else {
                console.log(`${diffHour}:${diffMin} hours after the start`);
            }
        }

    } else {
        if (totalDiffTime <= 30){
            console.log('On time');
            console.log(`${totalDiffTime} minutes before the start`);
        } else {
            console.log('Early');
            if (totalDiffTime < 60) {
                console.log(`${totalDiffTime} minutes before the start`);
            } else {
                if (diffMin < 10) {
                    console.log(`${diffHour}:0${diffMin} hours before the start`);
                } else {
                    console.log(`${diffHour}:${diffMin} hours before the start`);
                }
            }

        }
         
    }

}
onTime(["10",
    "00",
    "10",
    "00"])
    
    
    
