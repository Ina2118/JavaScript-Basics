function vacationBookList(input){

    let pageCount = Number(input[0]);
    let pagePerHour = Number(input[1]);
    let countDays = Number(input[2]);

    let totalTimeNeed = pageCount / pagePerHour;

    let resultat = totalTimeNeed / countDays;

console.log(resultat);

}
vacationBookList(["212 ","20 ","2 "]); 