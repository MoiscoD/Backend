const express = require("express")
const router = express.Router()

const userModel = require("../models/user.model")
const productModel = require("../models/product.model")

router.get("/", (request, response) => {
  //   response.send("<h1>Hello Student</h1>");
  // response.send(url)
  response.sendFile(`${__dirname}/index.html`);
});

router.get("/user", (req, res) => {
  res.send(url);
});

router.get("/about", (req, res) => {
  // res.send("About Page")
  // C:\Users\peter\Desktop\All Coding Classes\Level 3 December Class\backend-project\index.html
  console.log(__dirname);
  // res.sendFile(__dirname + "/index.html")
  res.sendFile(`${__dirname}/about.html`);
});

router.get("/first", (req, res) => {
  res.render("index");
});

router.get("/services", (req, res) => {
  res.render("services");
});

router.get("/dashboard", (req, res) => {
  res.render("dashboard", { name: "Petertechy", gender: "male", allStudents });
});

router.get("/sign-up", (req, res) => {
  res.render("signup");
});

router.post("/register", (req, res) => {
  // allStudents.push(req.body)
  console.log(req.body);
  let form = new userModel(req.body);
  form
    .save()
    .then(() => {
      console.log("User saved in db");
    })
    .catch((error) => {
      console.log(error);
    });
  // console.log(allStudents)
  // res.send("User successfully Register")
  // res.redirect("dashboard")
});

//To add product

router.get("/add-product", (req, res) => {
  res.render("product");
});

//To add user
router.get("/add-user",(req, res) =>{
    res.render("signup")
})




router.post("/product", (req, res) => {
 

router.get("/all-product", (req, res) => {
  productModel
    .find()
    .then((products) => {
      console.log(products);
      // res.send("I receive it")
      res.render("allProducts", { allProducts: products });
    })
    .catch((error) => {
      console.log(error);
      res.status(500).send("Error fetching products");
    });
});

router.post("/delete/:id", (req, res) => {
  console.log(req.params.id);
  const productId = req.params.id;

  if (!mongoose.Types.ObjectId.isValid(productId)) {
    return res.status(400).send("Invalid product id");
  }

  productModel
    .findByIdAndDelete(productId)
    .then(() => {
      console.log("Product deleted");
      res.redirect("/all-product");
    })
    .catch((error) => {
      console.log(error);
      res.status(500).send("Error deleting product");
    });
});

router.get("/edit-product/:id", (req, res) => {
  const productId = req.params.id;

  if (!mongoose.Types.ObjectId.isValid(productId)) {
    return res.status(400).send("Invalid product id");
  }

  productModel
    .findById(productId)
    .then((product) => {
      res.render("editProduct", { product });
      console.log(product);
    })
    .catch((error) => {
      console.log("There is an error");
      console.log(error);
      res.status(500).send("Error loading product");
    });
});


router.post("/update-product/:id", (req,res)=>{
  const productId = req.params.id

  productModel.findByIdAndUpdate(productId, req.body)
  .then(()=>{
    console.log("Product Updated")
    res.redirect("/all-product")
  })
  .catch((error)=>{
    console.log(error)
  })
})

module.exports = router
