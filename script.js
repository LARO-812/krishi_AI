// ==================================================
// KRISHI AI - MAIN APPLICATION
// Developed by RL Labs
// Developer: Ziyan Desai
// ==================================================


// 1. PAGE NAVIGATION

function showPage(pageId, navButton) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    document.querySelectorAll(".nav-item").forEach(button => {
        button.classList.remove("active");
    });

    if (navButton) {
        navButton.classList.add("active");
    } else {
        const pageIndex = {
            home: 0,
            chat: 1,
            doctor: 2,
            crops: 3,
            weather: 4
        };

        const buttons = document.querySelectorAll(".nav-item");

        if (pageIndex[pageId] !== undefined) {
            buttons[pageIndex[pageId]].classList.add("active");
        }
    }

    window.scrollTo(0, 0);
}


// 2. CHATBOT

function addMessage(text, sender) {
    const messages = document.getElementById("chatMessages");

    const message = document.createElement("div");
    message.className = "message " + sender;

    if (sender === "bot") {
        const avatar = document.createElement("div");
        avatar.className = "avatar";
        avatar.textContent = "🌱";
        message.appendChild(avatar);
    }

    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.textContent = text;

    message.appendChild(bubble);
    messages.appendChild(message);

    messages.scrollTop = messages.scrollHeight;

    saveChat();
}


// Basic farming knowledge response engine.
// This is a local demonstration chatbot, NOT a connected AI model.

function farmingResponse(question) {
    const q = question.toLowerCase();

    if (
        q.includes("hello") ||
        q.includes("hi") ||
        q.includes("namaste")
    ) {
        return "Namaste! 🌱 Welcome to Krishi AI.\n\nI can help you with crop cultivation, soil, irrigation, plant health, fertilizers and farming information.\n\nWhat would you like to know?";
    }

    if (
        q.includes("tomato") ||
        q.includes("tamatar")
    ) {
        return "🍅 TOMATO FARMING\n\n• Choose a variety suitable for your region.\n• Use well-drained soil.\n• Provide adequate sunlight.\n• Water consistently without waterlogging.\n• Monitor plants regularly for pests and diseases.\n\nYour local agricultural department can advise on suitable varieties and planting schedules.\n\nAre you growing tomatoes or facing a problem?";
    }

    if (
        q.includes("rice") ||
        q.includes("paddy") ||
        q.includes("dhan")
    ) {
        return "🌾 RICE FARMING\n\nRice requirements depend on the variety, climate, soil and water availability.\n\nImportant considerations:\n\n• Suitable seed variety.\n• Proper field preparation.\n• Appropriate water management.\n• Soil-test-based nutrient management.\n• Regular crop monitoring.\n\nWhich state are you farming in?";
    }

    if (
        q.includes("wheat") ||
        q.includes("gehu")
    ) {
        return "🌾 WHEAT FARMING\n\nWheat generally requires suitable temperatures, soil moisture and a locally recommended variety.\n\nImportant points:\n\n• Prepare a suitable seedbed.\n• Use certified seeds.\n• Follow local sowing recommendations.\n• Monitor weeds and diseases.\n• Base fertilizer decisions on soil testing.";
    }

    if (
        q.includes("yellow") ||
        q.includes("leaves") ||
        q.includes("leaf")
    ) {
        return "🍃 WHY ARE LEAVES TURNING YELLOW?\n\nPossible causes include:\n\n1. Nutrient deficiency.\n2. Excessive or insufficient watering.\n3. Root stress.\n4. Pest or disease problems.\n5. Environmental stress.\n\nUpload a clear photograph in Plant Doctor.\n\nPlease also provide the crop name and plant age. A photograph alone cannot confirm every diagnosis.";
    }

    if (
        q.includes("fertilizer") ||
        q.includes("manure") ||
        q.includes("compost")
    ) {
        return "🧪 FERTILIZER GUIDANCE\n\nFertilizer requirements depend on:\n\n• Crop type.\n• Soil test results.\n• Crop growth stage.\n• Local recommendations.\n\nOrganic matter and properly prepared compost can support soil health.\n\nAvoid applying fertilizer without understanding the crop's nutrient requirements.";
    }

    if (
        q.includes("water") ||
        q.includes("irrigation")
    ) {
        return "💧 IRRIGATION GUIDANCE\n\nCommon irrigation methods include:\n\n1. Drip irrigation.\n2. Sprinkler irrigation.\n3. Surface irrigation.\n\nThe appropriate method depends on crop, soil, water availability and farm conditions.\n\nAvoid unnecessary waterlogging and check soil moisture regularly.";
    }

    if (
        q.includes("soil") ||
        q.includes("ph")
    ) {
        return "🌱 SOIL HEALTH\n\nImportant soil properties include:\n\n• pH.\n• Nitrogen.\n• Phosphorus.\n• Potassium.\n• Organic matter.\n• Soil texture.\n\nA laboratory soil test is useful before deciding on fertilizer applications.\n\nYou can also use our Soil Analysis section to review your test values.";
    }

    if (
        q.includes("pest") ||
        q.includes("insect") ||
        q.includes("bug")
    ) {
        return "🐛 PEST MANAGEMENT\n\nStart with identification:\n\n• Inspect affected leaves and stems.\n• Check several plants.\n• Record the type of damage.\n• Identify the pest before selecting treatment.\n\nIntegrated Pest Management (IPM) combines monitoring, prevention and appropriate control methods.\n\nAvoid applying pesticides until the problem and recommended treatment are verified.";
    }

    if (
        q.includes("organic") ||
        q.includes("natural farming")
    ) {
        return "🌿 ORGANIC FARMING\n\nCommon practices include:\n\n• Composting.\n• Crop rotation.\n• Green manuring.\n• Mulching.\n• Biological pest management.\n\nThe right combination depends on your soil, crop and local conditions.";
    }

    if (
        q.includes("market") ||
        q.includes("price") ||
        q.includes("mandi")
    ) {
        return "📈 MARKET INFORMATION\n\nMarket prices vary by location, quality, variety and date.\n\nOpen the Market Information section to prepare a search for your crop and state.\n\nAlways verify the latest mandi price before making a selling decision.";
    }

    if (
        q.includes("weather") ||
        q.includes("rain")
    ) {
        return "🌦️ WEATHER INFORMATION\n\nWeather affects irrigation, sowing, harvesting and crop protection.\n\nOpen the Weather section and enter your city or district to check current information online.";
    }

    if (
        q.includes("crop rotation") ||
        q.includes("rotation")
    ) {
        return "🌾 CROP ROTATION\n\nCrop rotation means growing different crops in sequence on the same land.\n\nPossible benefits:\n\n• Improved soil management.\n• Better use of nutrients.\n• Breaking some pest and disease cycles.\n• Greater cropping diversity.\n\nChoose rotations suitable for your local climate and soil.";
    }

    return "🌱 WELCOME TO KRISHI AI\n\nI can provide basic farming information about:\n\n• Crop cultivation.\n• Soil health.\n• Fertilizers.\n• Irrigation.\n• Plant problems.\n• Pest management.\n• Organic farming.\n• Crop rotation.\n• Weather and markets.\n\nFor more relevant guidance, tell me:\n\n1. Your crop name.\n2. Your state or district.\n3. The problem you are facing.\n\nNote: This prototype uses a local response engine. A real AI model is not connected yet.";
}


function sendMessage() {
    const input = document.getElementById("userInput");
    const question = input.value.trim();

    if (!question) return;

    addMessage(question, "user");

    input.value = "";

    setTimeout(() => {
        const answer = farmingResponse(question);
        addMessage(answer, "bot");
    }, 350);
}


function quickAsk(question) {
    document.getElementById("userInput").value = question;
    sendMessage();
}


// SAVE CHAT HISTORY

function saveChat() {
    const messages = document.getElementById("chatMessages");

    const history = Array.from(
        messages.querySelectorAll(".message")
    ).map(msg => ({
        sender: msg.classList.contains("user") ? "user" : "bot",
        text: msg.querySelector(".bubble").textContent
    }));

    try {
        localStorage.setItem("krishiChat", JSON.stringify(history));
    } catch (error) {
        console.log("Chat history could not be saved.");
    }
}


function loadChat() {
    try {
        const history = JSON.parse(
            localStorage.getItem("krishiChat")
        );

        if (!Array.isArray(history) || history.length === 0) return;

        const messages = document.getElementById("chatMessages");
        messages.innerHTML = "";

        history.forEach(item => {
            if (
                item &&
                typeof item.text === "string" &&
                (item.sender === "user" || item.sender === "bot")
            ) {
                addMessage(item.text, item.sender);
            }
        });

    } catch (error) {
        console.log("Starting a new chat.");
    }
}


// CLEAR CHAT HISTORY

function clearChat() {
    if (!confirm("Do you want to clear your chat history?")) return;

    localStorage.removeItem("krishiChat");

    const messages = document.getElementById("chatMessages");
    messages.innerHTML = "";

    addMessage(
        "Namaste! 🌱 Welcome back to Krishi AI. How can I help you?",
        "bot"
    );
}


// 3. CROP MANAGER

let crops = [];


function loadCrops() {
    try {
        const stored = JSON.parse(
            localStorage.getItem("krishiCrops")
        );

        crops = Array.isArray(stored) ? stored : [];

    } catch (error) {
        crops = [];
    }

    displayCrops();
}


function addCrop() {
    const name = document.getElementById("cropName").value.trim();
    const area = document.getElementById("cropArea").value;
    const date = document.getElementById("cropDate").value;

    if (
        !name ||
        !area ||
        Number(area) <= 0 ||
        !date
    ) {
        alert("Please enter a valid crop name, area and planting date.");
        return;
    }

    if (new Date(date) > new Date()) {
        alert("Planting date cannot be in the future.");
        return;
    }

    crops.push({
        name: name,
        area: Number(area),
        date: date
    });

    localStorage.setItem("krishiCrops", JSON.stringify(crops));

    document.getElementById("cropName").value = "";
    document.getElementById("cropArea").value = "";
    document.getElementById("cropDate").value = "";

    displayCrops();

    alert("Crop added successfully!");
}


function displayCrops() {
    const list = document.getElementById("cropList");

    if (!list) return;

    if (!crops.length) {
        list.innerHTML = '<p class="empty">No crops added yet.</p>';
        return;
    }

    list.innerHTML = "";

    crops.forEach((crop, index) => {
        const item = document.createElement("div");
        item.className = "crop-item";

        const title = document.createElement("h3");
        title.textContent = "🌾 " + crop.name;

        const details = document.createElement("p");

        const planted = new Date(crop.date + "T00:00:00");
        const today = new Date();

        const ageDays = Math.max(
            0,
            Math.floor((today - planted) / 86400000)
        );

        details.textContent =
            crop.area + " acres • Planted: " +
            crop.date + " • " + ageDays + " days old";

        const remove = document.createElement("button");
        remove.className = "primary-btn";
        remove.textContent = "Remove crop";

        remove.onclick = () => {
            if (!confirm("Remove this crop record?")) return;

            crops.splice(index, 1);

            localStorage.setItem(
                "krishiCrops",
                JSON.stringify(crops)
            );

            displayCrops();
        };

        item.appendChild(title);
        item.appendChild(details);
        item.appendChild(remove);

        list.appendChild(item);
    });
}


// 4. PLANT DOCTOR

document.getElementById("plantImage").addEventListener(
    "change",
    function() {
        const file = this.files[0];
        const preview = document.getElementById("imagePreview");
        const result = document.getElementById("plantResult");

        preview.innerHTML = "";
        result.textContent = "";

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            this.value = "";
            return;
        }

        if (file.size > 8 * 1024 * 1024) {
            alert("Please choose an image smaller than 8 MB.");
            this.value = "";
            return;
        }

        const image = document.createElement("img");

        image.src = URL.createObjectURL(file);
        image.alt = "Selected crop photograph";
        image.style.maxWidth = "100%";
        image.style.borderRadius = "12px";

        preview.appendChild(image);
    }
);


function analyzePlant() {
    const file = document.getElementById("plantImage").files[0];
    const result = document.getElementById("plantResult");

    if (!file) {
        alert("Please upload a crop photograph first.");
        return;
    }

    result.textContent =
        "📷 Photograph received successfully!\n\n" +
        "The image is ready for review, but automatic AI disease detection is not connected in this prototype.\n\n" +
        "Please check:\n" +
        "• Which crop is affected?\n" +
        "• Which part of the plant is affected?\n" +
        "• When did the symptoms begin?\n\n" +
        "Consult a local agricultural expert for confirmation before treatment.";
}


// 5. SOIL ANALYSIS

function analyzeSoil() {
    const phInput = document.getElementById("soilPH").value;
    const nInput = document.getElementById("soilN").value;
    const pInput = document.getElementById("soilP").value;
    const kInput = document.getElementById("soilK").value;

    const result = document.getElementById("soilResult");

    const ph = Number(phInput);
    const n = Number(nInput);
    const p = Number(pInput);
    const k = Number(kInput);

    if (
        phInput === "" ||
        nInput === "" ||
        pInput === "" ||
        kInput === "" ||
        !Number.isFinite(ph) ||
        ph < 0 ||
        ph > 14 ||
        !Number.isFinite(n) || n < 0 ||
        !Number.isFinite(p) || p < 0 ||
        !Number.isFinite(k) || k < 0
    ) {
        alert("Please enter valid soil test values.");
        return;
    }

    let phResult = "";

    if (ph < 6) {
        phResult = "The soil is acidic.";
    } else if (ph <= 7.5) {
        phResult = "The soil is around neutral to slightly alkaline.";
    } else {
        phResult = "The soil is alkaline.";
    }

    result.textContent =
        "🧪 SOIL TEST SUMMARY\n\n" +
        "Soil pH: " + ph + "\n" +
        "Interpretation: " + phResult + "\n\n" +
        "Nitrogen: " + n + "\n" +
        "Phosphorus: " + p + "\n" +
        "Potassium: " + k + "\n\n" +
        "IMPORTANT:\n" +
        "NPK values have been recorded, but their interpretation depends on units, laboratory method and local soil reference ranges.\n\n" +
        "A crop-specific fertilizer recommendation requires a verified soil test and crop details.";
}


// 6. MARKET INFORMATION

function searchMarket() {
    const crop = document.getElementById("marketCrop").value.trim();
    const state = document.getElementById("marketState").value.trim();

    if (!crop || !state) {
        alert("Enter crop name and state.");
        return;
    }

    const query = encodeURIComponent(
        crop + " mandi market price " + state + " India"
    );

    const url =
        "https://www.google.com/search?q=" + query;

    document.getElementById("marketResult").textContent =
        "Search prepared for " + crop + " in " + state +
        ". Opening an online search. Verify the market, date and price unit before relying on any result.";

    window.open(url, "_blank");
}


// 7. WEATHER INFORMATION

function getWeather() {
    const city = document.getElementById("weatherCity").value.trim();

    if (!city) {
        alert("Please enter a city or district.");
        return;
    }

    const query = encodeURIComponent(city + " current weather forecast");

    const url =
        "https://www.google.com/search?q=" + query;

    document.getElementById("weatherResult").textContent =
        "Opening current weather information for " + city +
        ". Check the forecast date and source.";

    window.open(url, "_blank");
}


// 8. LANGUAGE SELECTION

function changeLanguage() {
    const choice = prompt(
        "Choose your language:\n\n1. English\n2. Hindi\n3. Kannada\n\nEnter 1, 2 or 3:"
    );

    if (choice === null) return;

    const languages = {
        "1": "English",
        "2": "Hindi",
        "3": "Kannada"
    };

    const selected = languages[choice.trim()];

    if (!selected) {
        alert("Invalid selection. Please choose 1, 2 or 3.");
        return;
    }

    localStorage.setItem("krishiLanguage", selected);

    document.querySelector(".language-btn").textContent =
        selected === "English" ? "EN ▾" :
        selected === "Hindi" ? "HI ▾" : "KN ▾";

    alert(
        selected + " selected.\n\nFull translation of the app interface is not yet implemented. You can still type questions in your preferred language, but responses are currently primarily in English."
    );
}


// 9. APPLICATION STARTUP

document.addEventListener("DOMContentLoaded", function() {
    loadChat();
    loadCrops();

    const savedLanguage = localStorage.getItem("krishiLanguage");

    if (savedLanguage) {
        const button = document.querySelector(".language-btn");

        if (button) {
            button.textContent =
                savedLanguage === "English" ? "EN ▾" :
                savedLanguage === "Hindi" ? "HI ▾" : "KN ▾";
        }
    }

    console.log("Krishi AI by RL Labs initialized.");
});