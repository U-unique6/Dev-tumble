const adminAuth = (req, res, next) => {
  const token = "xyc";
  const isAutorized = token === "xyc";
  if (isAutorized) {
    console.log("Admin authorized");
    next();
  } else {
    res.status(401).send("Unauthorized admin");
  } 
};

const userAuth = (req, res, next) => {
const token = "xyx";
const isAutorized = token === "xyx";
if (isAutorized) {
    console.log("User authorized");
  next();
} else {
  res.status(401).send("Unauthorized user");     
}
};

module.exports = { adminAuth, userAuth };