import app from "./app";
import { sequelize } from "./config/database";

const PORT = 5000;

sequelize
  .sync()
  .then(() => {
    console.log("Database Connected");

    app.listen(PORT, () => {
      console.log(`Server running on ${PORT}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });