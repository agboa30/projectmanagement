import { User } from "../models/user.models.js";
import { ApiError } from "../utils/api-erroe.js";
import { asyncHandler } from "../utils/async-handler.js";
import Jwt from "jsonwebtoken";

export const verifyJWT = asyncHandler(async (req, res, next) => {
  const token =
    req.cookies?.accessToken ||
    req.header("authorization")?.replace("Bearer ", "").trim();

  if (!token) {
    throw new ApiError(401, "unauthorized request");
  }

  try {
    const decodedToken = Jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
    const user = await User.findById(decodedToken?._id).select(
      "-password -refreshTokens -emailVerificationToken -emailVerificationTokenExpiry",
    );

    if (!user) {
      throw new ApiError(401, "invalid access token");
    }
    req.user = user
    next()
  } catch (error) {
     throw new ApiError(401, "invalid access token");
  }
});
