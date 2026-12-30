import mongoose from 'mongoose';
const todoSchema=mongoose.Schema({
      title:{type:String,required: true, trim: true},
    completed:{
        type:Boolean,
        default:false,
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },
    history: [
      {
        action: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
      },
    ],
  },

{timestamps:true});
export default mongoose.model("Todo",todoSchema);