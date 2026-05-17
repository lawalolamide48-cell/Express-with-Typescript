import mongoose, {Schema, Document} from 'mongoose';

//describes the shape of a blog document
interface IBlog extends Document {  
    author: string;
    name: string;
    description: string;
}

//defines how Mongodb stores the data
const BlogSchema: Schema<IBlog> = new Schema({
    author : {
        type : String,
        required : true,
        default : "Anonymous"
    },
    name : {
        type : String,
        required : true
    },
    description : {
        type : String,
        required : true
    }
}, {    timestamps : true});

//creates a model that enforces both the schema from Mongodb and the interface from TypeScript
export const Blog = mongoose.model<IBlog>('Blog', BlogSchema);