import app from "./src/app.js";
import cors from 'cors';


const porta = 300;
app.use(cors({origin: "*"}));

app.listen(porta, () => {
    console.log("server OK");
});