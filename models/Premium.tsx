import mongoose, { Schema, Document } from "mongoose";

export interface Premium extends Document {
  user: string;

}

const jobSchema = new Schema<Premium>(
  {
    user : {
      type : Schema.Types.ObjectId,
      ref : "User"
    },
    plan : {
        type : String,
        emun : ['a' , 'b' , 'c']
    },
    credit : {
        type : Number,
        default : 0
    }
  }
);

export default mongoose.model<Premium>("Job", jobSchema);
