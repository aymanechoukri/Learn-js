const messageFiend = document.querySelector(".messge-friend");

const message1 = document.getElementById("message1");
const message2 = document.getElementById("message2");
const message3 = document.getElementById("message3");

const seeMessage = document.getElementById("see-message");

const messageObj = {
    message1: {
        see: "I don’t need anything in this world as long as I have you.\nYour smile is my happiness, and your presence is my peace.\nI love you more than words can ever explain. ❤️",
    borderColor: "#F52727"
    },

    message2: {
        see: "Every day with you feels like a beautiful dream.\nYou are my favorite person, my happiness, and my heart’s home.\nI’m so lucky to call you mine. ❤️✨",
        borderColor: "#FA8F8F"
    },

    message3: {
        see: "You make my life brighter, softer, and more meaningful.\nThank you for being you — the girl who changed my world.\nI love you endlessly, and that will never change. 💗🌙",
    borderColor: "#FCBBBB"
    },
};

function dispalyMessage(genre) {
    if(messageObj.hasOwnProperty(genre)) {
        seeMessage.textContent = messageObj[genre].see;
        messageFiend.style.borderColor = messageObj[genre].borderColor;
    }
}


message1.addEventListener("click", function() {
    dispalyMessage("message1");
});
message2.addEventListener("click", function() {
    dispalyMessage("message2");
});
message3.addEventListener("click", function() {
    dispalyMessage("message3");
});

