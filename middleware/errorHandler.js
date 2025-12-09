const constants = require("../constant")
const errorHandler = (err, req, res, next) => {
  const sCode = res.statusCode ? res.statusCode : 500
  switch (sCode) {
    case constants.VALIDATION_ERROR:
      res.json({title: "validation", message: err.message, stackTrace: err.stack}) //stackTrace: process.env.NODE_ENV === "production" ? null : err.stack
      break;
    case constants.NOT_FOUND:
      res.json({title: "not found", message: err.message, stackTrace: err.stack})
      break;
    case constants.FORBIDDEN:
      res.json({title: "forbidden", message: err.message, stackTrace: err.stack})
      break;
    case constants.UNAUTHORIZED:
      res.json({title: "unauthorised", message: err.message, stackTrace: err.stack})
      break;
    case constants.SERVER_ERROR:
      res.json({title: "server error", message: err.message, stackTrace: err.stack})
      break;
    
    default:
      console.log("no error, all good!")
      break;
  }
  
}

module.exports = errorHandler