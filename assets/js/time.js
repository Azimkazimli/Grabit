const endTime = new Date();
endTime.setDate(endTime.getDate() + 25);
endTime.setHours(endTime.getHours() + 23);
endTime.setMinutes(endTime.getMinutes() + 38);
endTime.setSeconds(endTime.getSeconds() + 46);

function updateCountdown() {
    const now = new Date();
    const diff = endTime - now;

    if (diff <= 0) {
        clearInterval(timer);
        document.querySelector('.countdown').innerHTML = "<span>Deal ended</span>";
        return alert("Vaxt bitdi!");

    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = String(hours).padStart(2, '0');
    document.getElementById("minutes").textContent = String(minutes).padStart(2, '0');
    document.getElementById("seconds").textContent = String(seconds).padStart(2, '0');
}

const timer = setInterval(updateCountdown, 1000);
updateCountdown();
