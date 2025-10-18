const screen = document.querySelector('input');
const numBtn = document.querySelectorAll('.number-btn');
const operatorBtn = document.querySelectorAll('.operator-btn');
const equalBtn = document.querySelector('.equal-btn');
const acBtn = document.getElementById('clearBtn');


var numList = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
var operatorList = ["+", "-", "*", "%"];



numBtn.forEach((button) => {
        button.addEventListener('click', () => {
                screen.value += button.textContent;
        })
})

operatorBtn.forEach((button) => {
        button.addEventListener('click', () => {
        var display = screen.value;
        var strLen = display.length;
        var lastChar = display[strLen - 1];

        if (display == '') {
                return; // Do Nothing
        }
        else if (numList.includes(lastChar)) {
                screen.value += button.textContent;       
        }
        else if (operatorList.includes(lastChar)) {
                return; // Do Nothing
        }
        })       
})

equalBtn.addEventListener('click', () => {
        var display = screen.value;
        var strLen = display.length;
        var lastChar = display[strLen - 1];
        
        if (display == '' || operatorList.includes(lastChar)) {
                return; // Do nothing
        }

        var result = eval(display);
        screen.value = result;

})


acBtn.addEventListener('click', () => {
        screen.value = '';
})


