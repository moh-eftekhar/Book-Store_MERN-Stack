import mongoose from "mongoose";

// 1- fist create a schema for the book
// 2- then create a model using that schema

const bookSchema = mongoose.Schema({
    title :{
        type:String,
        required: true
    },
    auther :{
        type: String,
        required: true
    },
    publishYear :{
        type: Number,
        required: true
    },
},
{timestamp: true}  //createAT UpdatedAT
);

const Book = mongoose.model("Book", bookSchema);

export default Book;