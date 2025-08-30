import Joi from "joi";

export const validateContact = (data) => {
  const schema = Joi.object({
    Email: Joi.string().email().unique().min(5).max(50).required(),

    ContactNumber: Joi.string()
      .pattern(/^[0-9]+$/)
      .min(10)
      .max(15)
      .required()
      .messages({}),

    UserName: Joi.string().min(5).max(10).required(),
    Message: Joi.string().min(6).max(200).required(),
  });

  return schema.validate(data);
};
