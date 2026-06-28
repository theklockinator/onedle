let guess = null; // null empty, -1 wrong, 0 in word, 1 correct position
let word = words[Math.floor(Math.random() * words.length)];

document.getElementsByClassName("stats")[0].textContent = JSON.parse(localStorage.getItem("guesses") ?? "[]").filter(i => i == 1).length;
document.getElementsByClassName("stats")[1].textContent = JSON.parse(localStorage.getItem("guesses") ?? "[]").filter(i => i == 0).length;
document.getElementsByClassName("stats")[2].textContent = JSON.parse(localStorage.getItem("guesses") ?? "[]").filter(i => i == -1).length;

document.onkeypress = function() { // detect typing
    document.getElementById("char").focus();
}

document.onkeydown = function(e) {
    if (e.key == "Backspace") {
        document.getElementById("char").focus();
    }
    else if (e.key == "Enter") {
        (!document.getElementById("enterbutton").disabled) ? document.getElementById("enterbutton").focus() : document.getElementById("newbutton").focus();
    }
}

let id = null;

document.getElementById("enterbutton").onclick = function() {
    if (document.getElementById("char").value != "") {
        document.getElementById("char").disabled = true;
        document.getElementById("enterbutton").disabled = true;

        guess = (document.getElementById("char").value == word.toUpperCase().charAt(0)) ? 1 : ((word.toUpperCase().includes(document.getElementById("char").value)) ? 0 : -1);

        localStorage.setItem("guesschars", JSON.stringify([...JSON.parse(localStorage.getItem("guesschars") ?? "[]"), document.getElementById("char").value]));
        localStorage.setItem("guesses", JSON.stringify([...JSON.parse(localStorage.getItem("guesses") ?? "[]"), guess]));

        document.getElementsByClassName("stats")[0].textContent = JSON.parse(localStorage.getItem("guesses") ?? "[]").filter(i => i == 1).length;
        document.getElementsByClassName("stats")[1].textContent = JSON.parse(localStorage.getItem("guesses") ?? "[]").filter(i => i == 0).length;
        document.getElementsByClassName("stats")[2].textContent = JSON.parse(localStorage.getItem("guesses") ?? "[]").filter(i => i == -1).length;

        // animate flip

        let height = 10;
        const originalheight = 10;
        const containerheight = 12;
        const fontsize = 9;

        let t = 0;
        const dt = 0.5;
        const maxt = 2*height;
        const duration = 200;

        clearInterval(id);
        id = setInterval(frame, duration/((maxt - t)/dt));
        
        function frame() {
            if (t >= maxt) {
                clearInterval(id);
                document.getElementById("feedback").textContent = `nope, the word was ${word}`;
            }
            else {
                t += dt;
                height = Math.min(Math.abs(t - originalheight), originalheight);
                scaleTextY(document.getElementById("char"), height/originalheight);
                // document.getElementById("char").style.height = height + "vh";
                // document.getElementById("charcontainer").style.height = containerheight/originalheight * height + "vh";
            }

            if (t >= containerheight) {
                document.getElementById("char").style.backgroundColor = (guess == -1) ? "#787c7f" : ((guess == 0) ? "#c8b653" : ((guess == 1) ? "#6ca965" : "transparent"));
                document.getElementById("char").style.borderColor = (guess == -1) ? "#787c7f" : ((guess == 0) ? "#c8b653" : ((guess == 1) ? "#6ca965" : "#787c7f"));
            }
        }
    }
}

document.getElementById("newbutton").onclick = function() {
    clearInterval(id);
    scaleTextY(document.getElementById("char"), 1);
    guess = null;
    word = words[Math.floor(Math.random() * words.length)];
    document.getElementById("char").value = "";
    document.getElementById("char").style.backgroundColor = "transparent";
    document.getElementById("char").style.borderColor = "#787c7f";
    document.getElementById("feedback").textContent = "";
    document.getElementById("char").disabled = false;
    document.getElementById("enterbutton").disabled = false;
    document.getElementById("char").focus();
}

document.getElementById("statsdetailsbutton").onclick = function() {
    document.getElementById("statsdetailspopup").hidden = false;
    document.getElementById("popupunfocus").style.zIndex = "999";

    document.getElementById("guessgrid").innerHTML = "";

    const colors = JSON.parse(localStorage.getItem("guesses") ?? "[]").map(color => (color == -1) ? "#787c7f" : ((color == 0) ? "#c8b653" : "#6ca965"))
    const guesschars = JSON.parse(localStorage.getItem("guesschars") ?? "[]")

    colors.forEach((color, index) => {
        const box = document.createElement("div");
        box.classList.add("box");

        box.style.backgroundColor = color;
        box.textContent = guesschars[index];

        document.getElementById("guessgrid").appendChild(box);
    })
}

document.getElementById("closestatsdetailspopup").onclick = function() {
    document.getElementById("statsdetailspopup").hidden = true;
    document.getElementById("popupunfocus").style.zIndex = "-999";
}

document.getElementById("popupunfocus").onclick = function(e) {
    if (!document.getElementById("statsdetailspopup").hidden) {
        document.getElementById("statsdetailspopup").hidden = true;
        document.getElementById("popupunfocus").style.zIndex = "-999";
    }
}

function scaleTextY(element, scaleY) {
    element.style.display = "inline-block";
    element.style.transform = `scaleY(${scaleY})`;
}
