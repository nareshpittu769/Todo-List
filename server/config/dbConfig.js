import mongoose from "mongoose";
import colors from "colors";

const connectDb = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI);
    console.log(
      `Data base connected.... ${connection.connection.host}`.cyan.bgYellow
    );
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

export { connectDb };
