import React from "react";
import Header from "../../components/Header";
import Servieces from "../../components/Servieces";
import Destinations from "../../components/Destinations";
import BookingSteps from "../../components/BookingSteps";
import Testimonial from "../../components/Testimonial";
import Footer from "../../components/Footer";
import AirlineLogo from "../../components/AirlineLogo";
import NewsLetter from "../../components/NewsLetter";

function Home() {
  return (
    <>
      <Header />
      <Servieces />
      <Destinations />
      <BookingSteps />
      <Testimonial />
      <AirlineLogo />
      <NewsLetter />
      <Footer />
    </>
  );
}

export default Home;
