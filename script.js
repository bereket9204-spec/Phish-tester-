const API_KEY = "AIzaSyD3TJtTLa5SK29eDJdOp8_DRVgR-DKEdRE";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;

const analyzeBtn = document.getElementById('analyzeBtn');
const userInput = document.getElementById('userInput');
const resultContainer = document.getElementById('resultContainer');
const aiResponse = document.getElementById('aiResponse');

analyzeBtn.addEventListener('click', async () => {
    const text = userInput.value.trim();
    if (!text) return alert("Please paste a message so I can help you!");

    // UI Feedback
    analyzeBtn.innerText = "🛡️ Scanning...";
    analyzeBtn.disabled = true;
    resultContainer.classList.remove('hidden');
    aiResponse.innerText = "Scanning for digital tricks... one moment.";

    // The Mentor Prompt
    const systemPrompt = `You are a friendly High School Safety Mentor. 
    A student is worried they received a scam. Please analyze this message kindly.
    Languages: Amharic, Afaan Oromoo, or English.
    
    Format your answer like this:
    🟢 STATUS: [Safe / Warning / Stay Away]
    🤔 THE TRICK: [Explain simply what is happening]
    💡 YOUR NEXT STEP: [One simple, calming piece of advice]

    Message to analyze: "${text}"`;

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: systemPrompt }] }],
                safetySettings: [
                    { category: "HARM_CATEGORY_DANGEROUS_CONTENT", threshold: "BLOCK_NONE" }
                ]
            })
        });

        const data = await response.json();
        
        if (data.candidates && data.candidates[0].content) {
            aiResponse.innerText = data.candidates[0].content.parts[0].text;
        } else if (data.error) {
            aiResponse.innerText = "I'm a little overwhelmed! Let's try again in a minute.";
            console.error("API Error:", data.error.message);
        } else {
            aiResponse.innerText = "I can't quite read this one, but if it feels strange, trust your gut and ignore it!";
        }
    } catch (error) {
        aiResponse.innerText = "Connection hiccup! Check your internet and let's try that again.";
    } finally {
        analyzeBtn.innerText = "Scan for Security";
        analyzeBtn.disabled = false;
    }
});
