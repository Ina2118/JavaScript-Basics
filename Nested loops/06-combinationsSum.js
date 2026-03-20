function combinationsSum(input) {
    let floor = Number(input[0]);
    let room = Number(input[1]);

    for (let currFloor = floor; currFloor > 0; currFloor--) {
        let currentRow = '';
        for (let currRooom = 0; currRooom < room; currRooom++) {

            if (currFloor === floor) {
                currentRow += `L${currFloor}${currRooom} `;
            } else if (currFloor % 2 === 0) {
                currentRow += `O${currFloor}${currRooom} `;
            } else {
                currentRow += `A${currFloor}${currRooom} `;
            }

        }
        console.log(currentRow);

    }

}
combinationsSum(["6", "4"])
