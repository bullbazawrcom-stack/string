// 1
let alfabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
console.log(alfabet.length);


// 2
function minTekst(tekst) {
    return tekst.length === 0 ? "Teksten er tom" : "Teksten er ikke tom";
}
console.log(minTekst(''));
console.log(minTekst('Røyken VGS'));


// 3
let setning = "HELLO WORLD";
console.log(setning.indexOf("W"));


// 4
let eksempel = "Hello";
console.log(eksempel.charAt(0));
console.log(eksempel.at(-1));


// 5
let tekst = "JavaScript";
console.log(tekst.slice(0, 4));
console.log(tekst.substring(0, 4));
console.log(tekst.substr(0, 4));


// 6
let text1 = "Apple, Banana, Kiwi";
let banana1 = text1.slice(7, 13);
console.log(banana1);


// 7
let text2 = "Apple, Banana, Kiwi";
let banana2 = text2.substring(7, 13);
console.log(banana2);


// 8
let text3 = "Apple, Banana, Kiwi";
let banana3 = text3.substr(7, 6);
console.log(banana3);


// 9
let text4 = "Hello World!";
let upper = text4.toUpperCase();
console.log(upper);


// 10
let text5 = "Hello World!";
let lower = text5.toLowerCase();
console.log(lower);


// 11
function delTekst(tekst) {
    return tekst.trim().split(" ");
}
let text6 = "      Røyken Videregående Skole      ";
console.log(delTekst(text6));


// 12
function erPalindrome(tekst) {
    let ren = tekst.toLowerCase().replace(/\s/g, "");
    let revers = ren.split("").reverse().join("");
    return ren === revers;
}
console.log(erPalindrome("level"));
console.log(erPalindrome("hello"));


// 13
function alfabetisk(tekst) {
    return tekst.split("").sort().join("");
}
let x = "serdar";
console.log(alfabetisk(x));


// 14
function tellBokstav(tekst, bokstav) {
    let count = 0;
    for (let i = 0; i < tekst.length; i++) {
        if (tekst[i] === bokstav) {
            count++;
        }
    }
    return count;
}
console.log(tellBokstav("Welcome to Norge", "o"));
