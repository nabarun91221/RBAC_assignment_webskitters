import Joi from "joi";

const blogDto = Joi.object({
    title: Joi.string().required(),
    content: Joi.object().required(), 
    cover: Joi.string().required()
})
export default blogDto;