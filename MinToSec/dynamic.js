let convertBtn = document.getElementById("convertBtn");
let timeInSeconds = document.getElementById("timeInSeconds");
let errorMsg = document.getElementById("errorMsg");

convertBtn.addEventListener("click",
    function() {
        let hoursInput = document.getElementById("hoursInput");
        let minutesInput = document.getElementById("minutesInput");
        let hoursInputValue = parseInt(hoursInput.value);
        let minutesInputVlaue = parseInt(minutesInput.value);

        if (hoursInput.value === "" || minutesInput.value === "") {
            errorMsg.textContent = "error";
            errorMsg.classList.add("heading");
        } else {
            let convert = ((hoursInputValue * 3600) + (minutesInputVlaue * 60));
            timeInSeconds.textContent = convert;
            timeInSeconds.classList.add("heading")
        }

    }
);