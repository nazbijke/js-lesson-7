const weekDays = document.querySelector(".week-days");
const date = document.querySelector(".date");
const time = document.querySelector(".time");

const day = date.querySelector(".day");
const moontth = date.querySelector(".month");
const year = date.querySelector(".year");

const hours = time.querySelector(".hours");
const minutes = time.querySelector(".minutes");
const second = time.querySelector(".second");

function getCurrentDay() {
    let days = [
        "Sunday",
        "Monday",
        "Tusday",
        "Wensday",
        "Thus",
        "Friday",
        "Saturday",
    ];
    let today = new Date();

    return days[today.getDay()];
}

let currentDay = getCurrentDay();
weekDays.innerHTML = currentDay;

Date.prototype.formatDate = function(formatDate = "dd-mm-yyyy"){
    const replaces = {
        yyyy: this.getFullYear(),
        mm: ("0" + (this.getMonth() + 1)).slice(-2),
        dd: ("0" + this.getDate()).slice(-2),
        hh: ("0" + this.getHours()).slice(-2),
        MM: ("0" + this.getMinutes()).slice(-2),
        ss: ("0" + this.getSeconds()).slice(-2),
    };

    let result = formatDate;

    for (const replace in replaces) {
        result = result.replace(replace, replaces[replace]);
    }

    return result;
};

function updateDateTime() {
    let now = new Date();

    day.textContent = now.formatDate("dd")
    moontth.textContent = now.formatDate("mm")
    year.textContent = now.formatDate("yyyy")
    
    hours.textContent = now.formatDate("hh")
    minutes.textContent = now.formatDate("MM")
    second.textContent = now.formatDate("ss")
}

updateDateTime();
setInterval(updateDateTime, 1000);
