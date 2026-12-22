require("dotenv").config(); 

// Importing Dependencies:

const express = require("express"); // imports express package and stores it in a variable express.
const cors = require("cors");   // imports the cors middleware.
// browser security mechanism that ensures wheather a frontend running running on one origin can access a backend running on another origin.

const connectDB = require("./connection"); // imports database connection -> function from our local file.


// Importing route files: MODULAR ROUTING 

const userRoutes =
  require("./routes/userRoutes");

const movieRoutes =
  require("./routes/movieRoutes");

const watchRoutes =
  require("./routes/watchRoutes");

const watchlistRoutes =
  require("./routes/watchListRoutes");

// importing our centralized error-handling middleware.
const errorMiddleware =
  require("./middleware/errorMiddleware"); 

// creating expresss application

const app = express();  // instance of the express Application  

app.use(cors());  //First middleware CORS globally

app.use(  // Second Middleware JSON parser (built in middleware that parses incoming JSON request bodies)
  express.json({
    limit: "1mb"
  })
);

// Defining root endpoints

app.get("/", (req, res) => {
  res.json({
    message: "Binge Diary API is running",
    status: "ok"
  });
});


// dedicated health-checkup endpoint

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Binge Diary API is healthy"
  });
});

// Registering those  api routes : all individual route modules become part of the main Express application.

app.use(
  "/api/users",
  userRoutes
);

app.use(
  "/api/movies",
  movieRoutes
);

app.use(
  "/api/watches",
  watchRoutes
);

app.use(
  "/api/watchlist",
  watchlistRoutes
);

app.use((req, res) => {  // handling undefined routes
  res.status(404).json({
    message: "Route not found"
  });
});

app.use(errorMiddleware);  // registers centralized error-handling middleware

const PORT =
  process.env.PORT || 8000;

const startServer = async () => {  // server startup function, connects application to the mongoDB and handles errors
  try {
    await connectDB();

    app.listen(
      PORT,
      () => {
        console.log(
          `Binge Diary API running on port ${PORT}`
        );
      }
    );
  } catch (error) {
    console.error(
      "Server startup failed:",
      error.message
    );

    process.exit(1);  // termination due to error
  }
};

startServer();