'use strict'

let content = 50;
let padding = 8;
let border = 4;
padding *= 2;
border *= 2;


function getElementWidth(content, padding, border) {
    return (content + padding + border)

}


console.log(getElementWidth("50px", "8px", "4px")); // 74
console.log(getElementWidth("60px", "12px", "8.5px")); // 101
console.log(getElementWidth("200px", "0px", "0px")); // 200
