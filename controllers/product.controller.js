const addProduct = (req, res) =>{
 let form = new productModel(req.body);
  form
    .save()
    .then(() => {
      console.log("Product saved");
      // res.send("Product added successfully");
      res.redirect("/all-product")
    })
    .catch((error) => {
      console.log(error);
    });

}
const allProduct = (req,res) =>{
    
}