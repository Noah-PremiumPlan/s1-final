"use strict";


runClock();
setInterval(runClock, 50);

function runClock() {
var now = new Date();
var newYear = new Date("January 1, 2027 00:00:00");
var nextYear = now.getFullYear() + 1;
newYear.setFullYear(nextYear);


var monthsLeft =(newYear.getFullYear() - now.getFullYear()) * 12 +((newYear.getMonth() - now.getMonth())-1) ;
    
var daysLeft = (newYear - now) / (1000 * 60 * 60 * 24);

var hrsleft = (daysLeft - Math.floor(daysLeft)) * 24;

var minsleft = (hrsleft - Math.floor(hrsleft)) * 60;

var secsleft = (minsleft - Math.floor(minsleft)) * 60;

var msleft = (secsleft - Math.floor(secsleft)) * 1000;

document.getElementById("months").textContent = Math.floor(monthsLeft);
document.getElementById("days").textContent = Math.floor(daysLeft);
document.getElementById("hours").textContent = Math.floor(hrsleft);
document.getElementById("minutes").textContent = Math.floor(minsleft);
document.getElementById("seconds").textContent = Math.floor(secsleft);
document.getElementById("milliseconds").textContent = Math.floor(msleft);

}