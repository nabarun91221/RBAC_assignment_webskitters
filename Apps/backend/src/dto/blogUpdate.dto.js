import Joi from "joi";
const blogUpdateDto = Joi.object({
  title: Joi.string(),
  content: Joi.object(),
  cover: Joi.string(),
  isApproved: Joi.boolean(),
  isPublished:Joi.boolean()
})
.min(1)              
.unknown(false);      

export default blogUpdateDto