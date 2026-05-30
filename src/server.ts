import app from "./app";
import "./worker";

app.listen(3000, () => {
  console.log("🚀 Server rodando em http://localhost:3000");
});