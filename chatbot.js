
// ==========================================
// CHATBOT VARIABLES
// ==========================================

let userName = "";


// ==========================================
// DISPLAY MESSAGE
// ==========================================

function displayMessage(text, sender, link = null) {

    const messages = document.getElementById("messages");

    const message = document.createElement("div");

    message.className = "message " + sender;

    message.textContent = text;

    // Add optional link
    if (link) {

        const paragraph = document.createElement("p");

        const anchor = document.createElement("a");

        anchor.href = link;
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        anchor.textContent = link;

        paragraph.appendChild(anchor);

        message.appendChild(paragraph);
    }

    messages.appendChild(message);

    messages.scrollTop = messages.scrollHeight;
}


// ==========================================
// RANDOM RESPONSE
// ==========================================

function randomResponse(responses) {

    return responses[
        Math.floor(Math.random() * responses.length)
    ];

}


// ==========================================
// AFRAID RESPONSE
// ==========================================

function getAfraidResponse() {

    return "Cast your cares on Jesus, for He cares for you.";

}


// ==========================================
// CHATBOT RESPONSE ENGINE
// ==========================================

function getBotResponse(input) {

    const text = input.toLowerCase().trim();


    // HELLO / HI

    if (/\b(hello|hi)\b/i.test(text)) {

        return randomResponse([
            "Hi, nice to meet you!",
            "What do you need help with?",
            "How can I help you?"
        ]);

    }


    // JESUS

    if (/\bjesus\b/i.test(text)) {

        return randomResponse([
            "Jesus loves you. " + getAfraidResponse(),
            "耶稣爱你"
        ]);

    }


    // AFRAID

    if (/\bafraid\b/i.test(text)) {

        return getAfraidResponse();

    }


    // LOVE GOD / JESUS / LORD

    if (/\bi love (god|jesus|lord)\b/i.test(text)) {

        return "To love God is to serve Him.";

    }


    // CHINESE GREETING

    if (text.includes("你好")) {

        return "你好吗";

    }


    // MATH

    if (/\bmath\b/i.test(text)) {

        return {
            text: "Here it is ....",
            link: "https://www.wolframalpha.com"
        };

    }


    // ANIMAL

    if (/\banimal\b/i.test(text)) {

        const animal = randomResponse([
            "cat",
            "dog",
            "hermit crab"
        ]);

        return "How is your " + animal + "?";

    }


    // NAME

    const nameMatch = text.match(/\bmy name is (.+)/i);

    if (nameMatch) {

        userName = nameMatch[1].trim();

        return "Hello " + userName + ".";

    }


    // PET

    const petMatch = text.match(/\bpet (.+)/i);

    if (petMatch) {

        return "Do you like your " + petMatch[1].trim() + "?";

    }


    // YES

    if (/^yes[.!?]*$/i.test(text)) {

        return "That is interesting.";

    }


    // NO

    if (/^no[.!?]*$/i.test(text)) {

        return "Tell me more.";

    }


    // DEFAULT RESPONSE

    return "I am ChatBot and I am here to help.";

}


// ==========================================
// SEND MESSAGE
// ==========================================

function sendMessage() {

    const input = document.getElementById("userInput");

    const text = input.value.trim();

    if (text === "") return;


    // Display user message

    displayMessage(text, "user");


    // Get chatbot response

    const response = getBotResponse(text);


    // Display chatbot response

    if (typeof response === "object") {

        displayMessage(
            response.text,
            "bot",
            response.link
        );

    } else {

        displayMessage(response, "bot");

    }


    // Clear input

    input.value = "";

    input.focus();

}


// ==========================================
// EVENT LISTENERS
// ==========================================

document.getElementById("sendButton").addEventListener(
    "click",
    sendMessage
);


document.getElementById("userInput").addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            sendMessage();

        }

    }
);
