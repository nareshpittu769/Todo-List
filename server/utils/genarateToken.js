import jwt from "jsonwebtoken";

export const genarateToken = (user_id) => {
  const accessToken = jwt.sign({ id: user_id }, process.env.JWT_SECRET, {
    expiresIn: "15m",
    
    // In JavaScript, when you calculate durations for things like setTimeout, you use milliseconds (e.g., 1000 * 60 * 60 for 1 hour).
    // But jsonwebtoken does NOT use milliseconds for expiresIn. It expects:
    // (e.g., 60 * 60 for 1 hour)

    // Seconds (as a number), OR
    // String format like "15m", "1h", etc. ( use This For Best Practice )
  });

  const refreshToken = jwt.sign({ id: user_id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });

  return { accessToken, refreshToken };
};
