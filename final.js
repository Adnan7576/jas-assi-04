// Problem 1
function totalFine(fare) {
    if (typeof fare !== "number" ||  fare < 0) {
        return "Invalid"; 
       
    }else{
         const surcharge = fare * 0.20;
        const total = fare + surcharge + 30;
        return total;  
    }
}
// Problem 2
function onlyCharacter(str) {
    if(typeof str !== "string" ){
        return "Invalid";
    }
else{
    let result =str.split(" ").join("");
    return result.toUpperCase();
}
}
// Problem 3
function bestTeam(player1, player2) {
    if (typeof player1 !== "object" || typeof player2 !== "object") {
        return "Invalid";
    }

    let total1 = player1.foul + player1.cardY + player1.cardR;
    let total2 = player2.foul + player2.cardY + player2.cardR;

    if (total1 < total2) {
        return player1.name;
    } else if (total2 < total1) {
        return player2.name;
    } else {
        return "Tie";
    }
}
// Problem 4
function isSame(arr1, arr2) {
    if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
        return "Invalid";
    }
    for (let i = 0; i < arr1.length; i++) {
        if (arr1[i] !== arr2[i]) {
            return false;
        }
    }
    return true;
}
// Problem 5
function resultReport(marks) {
    if (!Array.isArray(marks)) {
        return "Invalid";
    }
    let total = 0;
    let passCount = 0;
    let failCount = 0;

    for (let i = 0; i < marks.length; i++) {
        let mark = marks[i];
        total += mark;
        if (mark >= 40) {
            passCount++;
        } else {
            failCount++;
        }
    }
let average;
if (marks.length > 0) {
    average = Math.round(total / marks.length);
} else {
    average = 0;
}
    return {
        finalScore: average,
        pass: passCount,
        fail: failCount
    };
}