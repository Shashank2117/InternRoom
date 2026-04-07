// import express from "express";
// import cors from "cors";
// import axios from "axios";
// import dotenv from "dotenv";

// dotenv.config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// const API_KEY = process.env.GOOGLE_API_KEY;

// app.post("/chat", async (req, res) => {
//     const { message } = req.body;

//     try {
//         const response = await axios.post(
//             `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`,
//             {
//                 contents: [
//                     {
//                         parts: [{ text: message }]
//                     }
//                 ]
//             }
//         );

//         const reply =
//             response.data.candidates[0].content.parts[0].text;

//         res.json({ reply });
//     } catch (error) {
//         console.log(error.message);
//         res.status(500).json({ reply: "Error getting response" });
//     }
// });

// app.listen(5000, () => console.log("Server running on port 5000"));









// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";

// dotenv.config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// app.post("/chat", async (req, res) => {
//     try {
//         const userMessage = req.body.message;

//         // TEMP FAKE AI RESPONSE (to test working)
//         const reply = `You said: ${userMessage}`;

//         res.json({ reply });

//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: "Something went wrong" });
//     }
// });

// app.listen(5000, () => {
//     console.log("Server running on port 5000");
// });






// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import { GoogleGenerativeAI } from "@google/generative-ai";

// dotenv.config();

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Initialize Gemini
// const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

// app.post("/chat", async (req, res) => {
//     try {
//         const userMessage = req.body.message;

//         const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

//         const result = await model.generateContent(userMessage);
//         const response = await result.response;
//         const text = response.text();

//         res.json({ reply: text });

//     } catch (error) {
//     console.error("FULL ERROR:", error);
//     res.status(500).json({ error: error.message });
// }
// });

// app.listen(5000, () => {
//     console.log("Server running on port 5000");
// });






import express from "express";
import cors from "cors";
import dotenv from "dotenv";
// import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY);

app.post("/chat", async (req, res) => {
    try {
        const userMessage = req.body.message;

        const response = await fetch(
            "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + process.env.GOOGLE_API_KEY,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [{ text: userMessage }]
                        }
                    ]
                })
            }
        );

        const data = await response.json();

        console.log("API RESPONSE:", data);

        const text =
            data.candidates?.[0]?.content?.parts?.[0]?.text ||
            "No response from AI";

        res.json({ reply: text });

    } catch (error) {
        console.error("🔥 FULL ERROR:", error);
        res.status(500).json({ error: error.message });
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});


console.log("KEYYYYYYYYYYYYY:", process.env.GOOGLE_API_KEY);


// console.log("API KEY:", process.env.GOOGLE_API_KEY);