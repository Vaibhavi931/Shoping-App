const mongoose=require("mongoose");
const ordermodel=mongoose.model("proorder",mongoose.Schema({
orderno:{type:String,required:true},
mobile:{type:String,required:true},
orderdate:{type:String,required:true},
address:{String,required:true},
paymentmode:{String,required:true},
status:{String,required:true}
}));
module.exports=ordermodel;