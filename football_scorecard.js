let count_1 = 0;
function increment_1() {
    count_1 = count_1 + 1;
    document.getElementById("count-1").innerText = count_1;
}

let count_2 = 0;
function increment_2() {
    count_2 = count_2 + 1;
    document.getElementById("count-2").innerText = count_2;
}

function save() {
    let result = " " + count_1 + " - " + count_2;
    document.getElementById("Save-el").innerText += result;
    if(count_1 > count_2){
        document.getElementById("Save-el").innerText += " | Manchester City Wins!";
    }
    else if(count_2 > count_1){
        document.getElementById("Save-el").innerText += " | Liverpool Wins!";
    }
    else{
        document.getElementById("Save-el").innerText += " | It's a Draw!";
    }
}

// - .innerText += result adds the score to whatever text is already inside that element.
// - The += means append instead of replacing.
// - The if-else statements check which team has a higher score and appends the appropriate message to the result.

