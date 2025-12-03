var mongoose = require("mongoose");
mongoose
  .connect(
    "mongodb+srv://adithyaa00005_db_user:adithya@cluster0.r8p8sxf.mongodb.net/studentapp?appName=Cluster0"
  )
  .then(() => {
    console.log("db connected");
  })
  .catch((err) => {
    console.log(err);
  });