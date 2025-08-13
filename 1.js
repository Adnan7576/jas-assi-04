function totalFine(fare) {
    if (typeof fare !== "number" ||  fare < 0) {
        return "Invalid"; 
       
    }else{
         const surcharge = fare * 0.20;
        const total = fare + surcharge + 30;
        return total;  
    }
}