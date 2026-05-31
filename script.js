const display = document.getElementById("display");

function addToDisplay(input){
    display.value += input;
}
function clearDisplay(){
    display.value = "";
}
function calculates(){
    try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value = "Error"
    }
    
}