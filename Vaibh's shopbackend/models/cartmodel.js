const mongoose=require("mongoose");
const cartmodel=mongoose.model("category",mongoose.Schema({
mobile:{type:String,required:true},
proid:{type:String,required:true},
quantity:{type:String,required:true}
}));
module.exports=cartmodel;