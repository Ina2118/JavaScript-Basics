function cake(input){

    let index = 0;
    let widh = Number(input[index++]);
    let lenght = Number(input[index++]);
    let currentElement = input[index++];


    let totalPieces = widh * lenght;
    let isEnough = true;

    while (currentElement !== "STOP") {
        let currentCount = Number(currentElement);

        totalPieces -= currentCount;

        if(totalPieces <= 0){
            isEnough = false;
            break;
        }
        currentElement = input[index++];
        
    }

    if(isEnough){
        console.log(`${totalPieces} pieces are left.`);
        
    }else{
        console.log(`No more cake left! You need ${Math.abs(totalPieces)} pieces more.`);
        
    }



}
cake(["10",
    "2",
    "2",
    "4",
    "6",
    "STOP"])
    
    