import header_img from "./Traveller-1.png";
import logo from "./Logo.png";
import microphoneIcon from "./microphoneIcon.png";
import satteliteIcon from "./satteliteIcon.png";
import settingIcon from "./settingIcon.png";
import airplaneIcon from "./airplaneIcon.png";
import rome from "./rome.png";
import london from "./london.jpg";
import europe from "./europe.png";
import stepOne from "./steps-1.png";
import stepTwo from "./steps-2.png";
import stepThree from "./steps-3.png";
import greece from "./greece.jpg";
import leafIcon from "./leaf.png";
import sendIcon from "./send.png";
import mapIcon from "./map.png";
import heartIcon from "./heart.png";
import buildingIcon from "./building.png";
import greeceBuilding from "./greece-building.png";
import mikeAvatar from "./mikeavatar.png";
import airline1 from "./airline-1.png";
import airline2 from "./airline-2.png";
import airline3 from "./airline-3.png";
import airline4 from "./airline-4.png";
import airline5 from "./airline-5.png";
import blueSendBtn from "./sendbluebg.png";
import instagramIcon from "./instagram.png";
import facebookIcon from "./Facebook.png";
import twitterIcon from "./twitter.png";

export const assets = {
  header_img,
  logo,
  microphoneIcon,
  satteliteIcon,
  settingIcon,
  airplaneIcon,
  rome,
  london,
  europe,
  stepOne,
  stepTwo,
  stepThree,
  greece,
  leafIcon,
  sendIcon,
  mapIcon,
  heartIcon,
  buildingIcon,
  greeceBuilding,
  mikeAvatar,
  airline1,
  airline2,
  airline3,
  airline4,
  airline5,
  blueSendBtn,
  instagramIcon,
  facebookIcon,
  twitterIcon,
};

export const servicesData = [
  {
    id: 1,
    icon: satteliteIcon, // آیکون Calculated Weather
    title: "Calculated Weather",
    desc: "Built Wicket longer admire do barton vanity itself do in it.",
    featured: false,
  },
  {
    id: 2,
    icon: airplaneIcon,
    title: "Best Flights",
    desc: "Engrossed listening. Park gate sell they west hard for the.",
    featured: true,
  },
  {
    id: 3,
    icon: microphoneIcon,
    title: "Local Events",
    desc: "Barton vanity itself do in it. Preford to men it engrossed listening.",
    featured: false,
  },
  {
    id: 4,
    icon: settingIcon,
    title: "Customization",
    desc: "We deliver outsourced aviation services for military customers",
    featured: false,
  },
];

export const destinationsData = [
  {
    img: rome,
    city: "Rome, Italty",
    price: "$5,42k",
    duration: "10 Days Trip",
  },
  {
    img: london,
    city: "London, UK",
    price: "$4.2k",
    duration: "12 Days Trip",
  },
  {
    img: europe,
    city: "Full Europe",
    price: "$15k",
    duration: "28 Days Trip",
  },
];

export const steps = [
  {
    id: 1,
    icon: stepOne,
    bg: "bg-amber-500",
    title: "Choose Destination",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
  },
  {
    id: 2,
    icon: stepTwo,
    bg: "bg-orange-500",
    title: "Make Payment",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
  },
  {
    id: 3,
    icon: stepThree,
    bg: "bg-teal-700",
    title: "Reach Airport on Selected Date",
    desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
  },
];

export const testimonials = [
  {
    avatar: "/mike.jpg",
    quote:
      "On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.",
    name: "Mike taylor",
    role: "Lahore, Pakistan",
  },
  {
    avatar: "/chris.jpg",
    quote: "",
    name: "Chris Thomas",
    role: "CEO of Red Button",
  },
];

export const airlines = [
  { id: 1, src: airline1, name: "axon Airlines" },
  { id: 2, src: airline2, name: "Jetstar" },
  { id: 3, src: airline3, name: "Expedia" },
  { id: 4, src: airline4, name: "QANTAS" },
  { id: 5, src: airline5, name: "Alitalia" },
];
