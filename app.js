/* 1 */let maxOfTwoNumbers = (x, y) => {
    if (x>y){
        return x
    }
    else{
        return y
    }
}
/* 2 */let isAdult = number => {
    if (number>18){
        return "Adult"
    }
    else {
        return "Minor"
    }
}
/* 3 */let isCharAVowel = char => {
    if (char==="a" || char==="e" || char==="o" || char==="u" || char==="i"){
        return true
    }
    else{
        return false
    }
}
/* 4 */let  generateEmail = (name, domain) => {
    return name+"@"+domain
}
/* 5 */let greetUser = (name, time) => {
    return  "Good " + time + ", " + name + "!"
}
/* 6 */let maxOfThree = (x,y,z) => {
    if (x>y){
        if (x>z){
            return x
        }
        else{
            return z
        }
    }
    else if (y>z){
        return y
    }
    else {
        return z
    }
}
/* 7 */let calculateTip = (x, pesentage) => x*(pesentage/100)
/* 8 */let convertTemperature = (x, type) => {
    if (type = "C"){
        return (x-32)/1.8
    }
    else if (type = "F"){
        return (x*1.8)+32
    } 
}
/* 9 */let basicCalculator = (x,y,operation) => {
    if (operation == "add"){
        return x+y
    }
    else if (operation == "subtract"){
        return x-y
    }
    else if (operation == "multiply"){
        return x*y
    }
    else if (operation == "divide"){
        return x/y
    }
}
console.log('Exercise 1 Result:', maxOfTwoNumbers(3, 9));
console.log('Exercise 2 Result:', isAdult(21));
console.log('Exercise 3 Result:', isCharAVowel("a"));
console.log('Exercise 4 Result:', generateEmail("johnsmith", "example.com"));
console.log('Exercise 5 Result:', greetUser("Sam", "morning"));
console.log('Exercise 6 Result:', maxOfThree(5, 10, 8));
console.log('Exercise 7 Result:', calculateTip(50, 20));
console.log('Exercise 8 Result:', convertTemperature(32, "C"));
console.log('Exercise 9 Result:', basicCalculator(10, 5, "subtract"));

