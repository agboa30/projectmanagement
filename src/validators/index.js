import { body } from "express-validator";

const userRegisterValidator = () => {
  return [
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Invalid email format"),

    body("username")
      .trim()
      .notEmpty()
      .withMessage("Username is required")
      .isLength({ min: 3, max: 30 })
      .withMessage("Username must be between 3 and 30 characters")
      .isLowercase()
      .withMessage("Username must be in lowercase"),

    body("password")
      .trim()
      .notEmpty()
      .withMessage("Password is required")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters long"),

    body("fullName")
      .optional()
      .trim()
      .isLength({ max: 50 })
      .withMessage("Full name must be at most 50 characters long"),
  ];
};

const userLoginValidator = () => {
  return [
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Invalid email format"),

    body("password")
    .trim()
    .notEmpty()
    .withMessage("Password is required"),
  ];
};

const userChangeCurrentPasswordValidator = () => {
  return [
    body('oldPassword')
    .notEmpty()
    .withMessage('old Password is Required'),
    body('newPassword')
    .notEmpty()
    .withMessage('new password is required')
  ]
}

const userForgotPasswordValidator = () => {
  return[
    body('email')
    .notEmpty()
    .withMessage('email is required')
    .isEmail()
    .withMessage('email is invalid')
  ]
}

const userResetForgotPasswordValidator = () => {
  return [
    body('newPassword')
    .notEmpty()
    .withMessage('password is required')
  ]
}

export {
  userRegisterValidator,
  userLoginValidator,
  userChangeCurrentPasswordValidator,
  userForgotPasswordValidator,
  userResetForgotPasswordValidator,
};
