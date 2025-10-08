import mongoose from "mongoose";

//! Define Schema
const movieSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  ratings: { type: Number, required: true, min: 1, max: 5 },
  money: {
    type: mongoose.Decimal128,
    required: true,
    validate: (v) => v >= 10,
  },
  genre: { type: Array },
  isActive: { type: Boolean },
  comments: [
    { value: { type: String }, published: { type: Date, default: Date.now } },
  ],
});

//! Creating Model
const movieModel = mongoose.model("Movie", movieSchema);

const mongodbAction = async () => {
  try {
//* Insert One  ------------
  /*   
   const m1= new movieModel({
      name: "movie 11",
      ratings: 4.5,
      money: 110,
      genre: ["action", "adventure"],
      isActive: true,
      comments: [{ value: "Comment for movie 11" }],
    });
    const result= await m1.save();
    console.log(result)
      */
    
//* Insert Many  -------------
    /* 
  const m1 = new movieModel({
  name: "IP Man",
  ratings: 4.5,
  money: 250,
  genre: ["Martial Arts", "Action"],
  isActive: true,
  comments: [{ insert: "Amazing martial arts choreography!" }],
});

const m2 = new movieModel({
  name: "Inception",
  ratings: 4.8,
  money: 160,
  genre: ["Sci-Fi", "Thriller"],
  isActive: true,
  comments: [{ insert: "Mind-bending plot and visuals." }],
});

const m3 = new movieModel({
  name: "The Shawshank Redemption",
  ratings: 4.9,
  money: 250,
  genre: ["Drama"],
  isActive: true,
  comments: [{ insert: "A timeless classic." }],
});

const m4 = new movieModel({
  name: "Avatar",
  ratings: 4.6,
  money: 237,
  genre: ["Sci-Fi", "Adventure"],
  isActive: true,
  comments: [{ insert: "Stunning visual effects." }],
});

const m5 = new movieModel({
  name: "Titanic",
  ratings: 4.7,
  money: 2000,
  genre: ["Romance", "Drama"],
  isActive: true,
  comments: [{ insert: "Heartwarming story." }],
});

    const result = await movieModel.insertMany([m1,m2,m3,m4,m5]) 
*/
   
  //* Get All data  -------------
    /*   
        const result = await movieModel.find(); //all movies
            result.forEach((movie) => {
            console.log(movie.ratings);
            }); 
    */
   /* 
      // const result = await movieModel.find().limit(5);
      // const result = await movieModel .find().skip(3);
      // const result = await movieModel.find().countD ocuments();
      // const result = await movieModel.find().sort({ name: -1 });
      // const result = await movieModel.find({money: {$lt:200} }); // $gt, $lt, $ne operator
      // const result = await movieModel.find({$and: [{money:2000},{ratings: 4.7}]});  // $or
      // console.log(result);

      //* Get One --------
      // 01
      // const result= await movieModel.findById('68d4c46fb9b24bcbb6227853', "name")
      // console.log(result);
      // or
      //     const result= await movieModel.findById('68d4c46fb9b24bcbb6227853')
      //    console.log(result.name, result.money);
      // 03
      // const result= await movieModel.findOne({name:"Titanic"})
      // console.log(result)
 */
      
// Update Document
    /* const result= await movieModel.updateOne({_id:"68d4c46fb9b24bcbb6227853"}, {name:"Avater", ratings:4.5})
      const result= await movieModel.updateMany({ratings:4.0}, {ratings:4.002})
    */

// Delete document
  /* 
  const result= await movieModel.findO neAndDelete("insertIdHere");
  const result= await movieModel.deleteOne({name:"Avater"});
  const result= await movieModel.deleteMany({ratings:4.05}); 
  */
 
 
  console.log("result")
  } 
  
  
  catch (error) {
    console.log(error);
  }
};

export { mongodbAction};

// 1:34:10
