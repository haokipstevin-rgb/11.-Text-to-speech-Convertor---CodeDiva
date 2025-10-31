function speak() {
    let text = document.getElementById("text").value;
    if (!text.trim()) return alert("Please enter some text!");
    let speech = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(speech);
}

function stopSpeech() {
    speechSynthesis.cancel();
}