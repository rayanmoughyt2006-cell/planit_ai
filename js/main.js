import { popup ,affchirespose} from "./ui.js";

popup();

import { sendata } from "./data.js";
import { dataformel } from "./utils.js";
import { build } from "./prompt.js";
import { savetolocalStorage } from "./localstorage.js";
import { SavesessionStorage } from "./sessionstorage.js";


const formel = document.getElementById("formel");



export const  projet = await dataformel(formel);
export const prompt = build(projet);
try {
    const result = await sendata(prompt);
    console.log("Gemini response:", result);
} catch (error) {
    console.error("API Error:", error);
}
export const airespose = await sendata(prompt)
savetolocalStorage(projet);
affchirespose();