;
import { Schema, model } from "mongoose";
const schema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    minlength: 7,
    maxlength: 200
  },
  content: {
    type: Object,
    required: true
  },
  cover: {
    type: String,
    default: ""
  },
  isApproved: {
    type: Boolean,
    default: false
  },
  isPublished: {
    type: Boolean,
    default: false
  },
  author: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true
  }
}, { timestamps: true })
export default model("Blog", schema)