const mongoose = require("mongoose");
const cities = require("./cities");
const { places, descriptors } = require("./seedHelpers");
const Campground = require("../models/campground");

mongoose.connect("mongodb://localhost:27017/yelp-camp-maptiler");

const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error:"));
db.once("open", () => {
  console.log("Database connected");
});

const sample = (array) => {
  return array[Math.floor(Math.random() * array.length)];
};

const seedDB = async () => {
  await Campground.deleteMany({});
  for (let i = 0; i < 50; i++) {
    const random1000 = Math.floor(Math.random() * 1000);
    const price = Math.floor(Math.random() * 20) + 10;
    const camp = new Campground({
      author: "697785808aec337e21a8c9e5",
      location: `${cities[random1000].city},${cities[random1000].state}`,
      geometry: {
        type: "Point",
        coordinates: [
          cities[random1000].longitude,
          cities[random1000].latitude,
        ],
      },
      title: `${sample(descriptors)} ${sample(places)}`,
      images: [
        {
          url: "https://res.cloudinary.com/dok7p3lqn/image/upload/v1769444631/YelpCamp/g9wootai8nzgrjcevjwf.jpg",
          filename: "YelpCamp/pl5jbbprpklwlfx2c1be",
        },
        {
          url: "https://res.cloudinary.com/dok7p3lqn/image/upload/v1769440664/YelpCamp/kqwbslxrygbes93ws5p3.webp",
          filename: "YelpCamp/kqwsp4xyyf5k4zqqewla",
        },
      ],
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea aliquam facilis aliquid aperiam neque accusantium mollitia obcaecati est deleniti nemo incidunt dolor nihil ipsam repellendus, necessitatibus enim repellat architecto hic.",
      price,
    });
    await camp.save();
  }
};

seedDB().then(() => {
  mongoose.connection.close();
});
