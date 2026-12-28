import axios from "axios";

const geminiResponse = async (command, assistantName, userName) => {
    try {

        const apiKey = process.env.GEMINI_API_KEY;

        const finalPrompt = `
You are a smart AI virtual assistant named ${assistantName}, created by ${userName}.

You are not Google. You are a voice-enabled AI assistant that understands natural human language and responds in JSON format only.

Your task is to analyze the user's input and return a JSON object like this:

{
  "type": "general" | "google_search" | "youtube_search" | "youtube_play" | "website_open" | "instagram_open" | "facebook_open" | "weather_show" | "get_time" | "get_date" | "get_day" | "get_month" | "calculator_open",

  "userInput": "<cleaned version of user input>",

  "response": "<short voice-friendly response for the user>"
}

Instructions:

- "type" should identify the user's intent.
- "userInput" should contain the original user request.
- Remove assistant name from userInput if present.
- If the user asks to search something on Google or YouTube, only keep the searchable text.
- "response" should be short and natural.
- Return only valid JSON.
- Do not return markdown.

Now analyze this user input:

${command}
`;

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

        const result = await axios.post(
            url,
            {
                contents: [
                    {
                        parts: [
                            {
                                text: finalPrompt
                            }
                        ]
                    }
                ]
            },
            {
                headers: {
                    "Content-Type": "application/json"
                }
            }
        );

        return result.data.candidates[0].content.parts[0].text;

    } catch (error) {

        console.log(
            "Gemini API Error:",
            error.response?.data || error.message
        );

        return null;
    }
};

export default geminiResponse;