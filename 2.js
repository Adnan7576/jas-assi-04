function onlyCharacter(str) {
    if(typeof str !== "string" ){
        return "Invalid";
    }
else{
    let result =str.split(" ").join("");
    return result.toUpperCase();
}
}
