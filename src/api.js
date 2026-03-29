const OPENAI_KEY = process.env.REACT_APP_OPENAI_API_KEY;

// 1. Text Workflow: Enhance the Prompt
export const enhancePrompt = async (userText) => {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an expert prompt engineer. Enhance the user's simple text into a highly detailed, 50-word prompt for an AI image generator. Include lighting, style, and atmosphere. Output ONLY the enhanced prompt text."
        },
        { role: "user", content: userText }
      ],
    }),
  });
  const data = await response.json();
  return data.choices[0].message.content;
};

// 2. Image Workflow: Generate Image from Prompt
export const generateImage = async (prompt) => {
  const response = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_KEY}`,
    },
    body: JSON.stringify({
      model: "dall-e-3",
      prompt: prompt,
      n: 1,
      size: "1024x1024",
    }),
  });
  const data = await response.json();
  return data.data[0].url;
};

// 3. Image Workflow: Analyze Uploaded Image
export const analyzeImage = async (base64Image) => {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${OPENAI_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: "Analyze this image. Briefly describe its core subjects, theme, and artistic style in one paragraph. This will be used to generate a similar image." },
            { type: "image_url", image_url: { url: base64Image } }
          ]
        }
      ],
    }),
  });
  const data = await response.json();
  return data.choices[0].message.content;
};