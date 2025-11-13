const GEMINI_API_KEY = 'AIzaSyAcM-VRnfd4jnC7Il6jHGe194fsqW_12fI';
const GEMINI_MODEL = 'gemini-2.5-flash'; 

export const callGemini = async (input) => {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;
    
    const requestBody = {
      contents: [{
        parts: [{ text: input }]
      }]
    };

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      if (!res.ok) {
        const errorData = await res.json();
      }

      const data = await res.json();
      
      const output = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!output) {
        throw new Error("No text found in the API response.");
      }
      return output;

    } catch (err) {
      console.error("API call failed:", err);
      throw err;
    }
  };
