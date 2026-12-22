
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  Compass,
  Headphones,
  MapPin,
  Play,
  ShieldCheck,
  Users,
  Waves,
  Mountain,
  TreePine,
  Globe2,
} from "lucide-react";

import "./Home.css";

import heroImage from "../assets/kaku-hero.jpg";
import queenImage from "../assets/queen-elizabeth-safari.jpg";
import sempayaImage from "../assets/sempaya-hot-springs.jpg";
import murchisonImage from "../assets/murchison-falls.jpg";
import craterImage from "../assets/fort-portal-crater-lakes.jpg";
import vanillaImage from "../assets/vanilla-farm-experience.jpg";
import kibaleImage from "../assets/kibale-chimpanzee-tracking.jpg";
import rwenzoriImage from "../assets/rwenzori-mountains.jpg";
import elephantsImage from "../assets/uganda-safari-elephants.jpg";
import lionsImage from "../assets/uganda-safari-lions.jpg";
import kazingaImage from "../assets/kazinga-channel-boat.jpg";
import bigodiImage from "../assets/bigodi-wetland.jpg";
import vehicleImage from "../assets/kaku-safari-vehicle.jpg";
import cultureImage from "../assets/uganda-cultural-experience.jpg";
import lodgeImage from "../assets/uganda-lodge.jpg";
import landscapeImage from "../assets/uganda-landscape.jpg";


const experiences = [
  {
    title: "Queen Elizabeth National Park",
    subtitle: "Wildlife Safari",
    duration: "03 DAYS",
    image: queenImage,
    category: "Wildlife",
  },
  {
    title: "Sempaya Hot Springs",
    subtitle: "Semuliki Natural Wonder",
    duration: "01 DAY",
    image: sempayaImage,
    category: "Nature",
  },
  {
    title: "Murchison Falls",
    subtitle: "The Mighty Nile Experience",
    duration: "05 DAYS",
    image: murchisonImage,
    category: "Safari",
  },
  {
    title: "Fort Portal Crater Lakes",
    subtitle: "Scenic Highland Escape",
    duration: "DAY TRIP",
    image: craterImage,
    category: "Adventure",
  },
  {
    title: "Vanilla Farm Experience",
    subtitle: "Discover Uganda's Flavours",
    duration: "HALF DAY",
    image: vanillaImage,
    category: "Culture",
  },
  {
    title: "Kibale Chimpanzee Tracking",
    subtitle: "Into the Tropical Forest",
    duration: "CONFIRM DURATION",
    image: kibaleImage,
    category: "Wildlife",
  },
  {
    title: "Rwenzori Mountains",
    subtitle: "Mountain Exploration",
    duration: "CONFIRM DURATION",
    image: rwenzoriImage,
    category: "Adventure",
  },
  {
    title: "Uganda Wildlife Encounters",
    subtitle: "Discover the African Wilderness",
    duration: "CONFIRM DURATION",
    image: elephantsImage,
    category: "Wildlife",
  },
  {
    title: "Kazinga Channel Boat Cruise",
    subtitle: "A Journey on the Water",
    duration: "CONFIRM DURATION",
    image: kazingaImage,
    category: "Experience",
  },
  {
    title: "Bigodi Wetland Sanctuary",
    subtitle: "Nature and Birdwatching",
    duration: "CONFIRM DURATION",
    image: bigodiImage,
    category: "Nature",
  },
];


const destinations = [
  {
    name: "Kibale Forest",
    description: "A remarkable forest experience and home to chimpanzees.",
    image: kibaleImage,
    number: "01",
  },
  {
    name: "Rwenzori Mountains",
    description: "Mountain landscapes, scenic trails and unforgettable views.",
    image: rwenzoriImage,
    number: "02",
  },
  {
    name: "Queen Elizabeth",
    description: "Wildlife, savannah landscapes and the Kazinga Channel.",
    image: elephantsImage,
    number: "03",
  },
];

const trustItems = [
  {
    icon: <Compass />,
    title: "Local Experiences",
    description: "Discover Uganda beyond the ordinary.",
  },
  {
    icon: <MapPin />,
    title: "Memorable Journeys",
    description: "Explore remarkable destinations.",
  },
  {
    icon: <ShieldCheck />,
    title: "Thoughtful Planning",
    description: "Travel arrangements built around your trip.",
  },
  {
    icon: <Users />,
    title: "Personalised Trips",
    description: "Journeys shaped around your interests.",
  },
  {
    icon: <Headphones />,
    title: "Travel Assistance",
    description: "Get in touch when planning your journey.",
  },
];

function Home() {
  const [destination, setDestination] = useState("Any destination");
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("2 Travellers");

  const handleSearch = (event) => {
    event.preventDefault();

    const message = [
      "Hello KAKU Tours and Travel, I would like to enquire about a trip.",
      `Destination: ${destination}`,
      `Travel date: ${travelDate || "Not yet decided"}`,
      `Travellers: ${travellers}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/256789842436?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <section
        className="hero-section"
        id="home"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="hero-overlay" />

        <div className="hero-content page-container">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span />
              EXPLORE · DISCOVER · EXPERIENCE
            </div>

            <h1>
              KAKU TOURS
              <br />
              AND TRAVEL
            </h1>

            <h2>Discover the Real Uganda.</h2>

            <p>
              From extraordinary wildlife encounters to the beautiful
              landscapes and cultures of Western Uganda, discover journeys
              that bring you closer to the heart of Africa.
            </p>

            <div className="hero-buttons">
              <a href="#experiences" className="primary-button">
                Explore Our Safaris <ArrowUpRight size={17} />
              </a>

              <a href="#about" className="watch-link">
                <span className="watch-icon">
                  <Play size={15} fill="currentColor" />
                </span>
                <span>
                  <strong>Discover KAKU</strong>
                  <small>Explore our approach</small>
                </span>
              </a>
            </div>
          </div>

          <div className="hero-location">
            <span className="location-line" />
            <span>WESTERN UGANDA · EAST AFRICA</span>
          </div>
        </div>

        <form className="trip-search" onSubmit={handleSearch}>
          <div className="search-field">
            <span className="search-field-icon">
              <MapPin size={19} />
            </span>
            <label htmlFor="destination">WHERE TO?</label>
            <div className="search-select-wrap">
              <select
                id="destination"
                value={destination}
                onChange={(event) => setDestination(event.target.value)}
              >
                <option>Any destination</option>
                <option>Queen Elizabeth National Park</option>
                <option>Kibale Forest</option>
                <option>Semuliki National Park</option>
                <option>Murchison Falls</option>
                <option>Fort Portal</option>
                <option>Rwenzori Mountains</option>
              </select>
              <ChevronDown size={15} />
            </div>
          </div>

          <div className="search-field">
            <span className="search-field-icon">
              <CalendarDays size={19} />
            </span>
            <label htmlFor="travel-date">WHEN?</label>
            <input
              id="travel-date"
              type="date"
              value={travelDate}
              onChange={(event) => setTravelDate(event.target.value)}
            />
          </div>

          <div className="search-field">
            <span className="search-field-icon">
              <Users size={19} />
            </span>
            <label htmlFor="travellers">TRAVELLERS</label>
            <div className="search-select-wrap">
              <select
                id="travellers"
                value={travellers}
                onChange={(event) => setTravellers(event.target.value)}
              >
                <option>1 Traveller</option>
                <option>2 Travellers</option>
                <option>3 Travellers</option>
                <option>4 Travellers</option>
                <option>5 Travellers</option>
                <option>6+ Travellers</option>
              </select>
              <ChevronDown size={15} />
            </div>
          </div>

          <button className="search-button" type="submit">
            Search Tours <ArrowRight size={17} />
          </button>
        </form>
      </section>

      <section className="trust-strip">
        <div className="trust-inner page-container">
          {trustItems.map((item) => (
            <div className="trust-item" key={item.title}>
              <span className="trust-icon">{item.icon}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      
<section className="experiences-section section-padding" id="experiences">
  <div className="page-container">

    <div className="section-heading experience-heading">
      <div>
        <span className="section-kicker">
          DISCOVER THE EXTRAORDINARY
        </span>

        <h2>Experiences Worth Travelling For.</h2>

        <p>
          From the wilderness of Uganda's national parks to the
          beauty of its forests, mountains and hidden natural wonders.
          Find the experience that speaks to you.
        </p>
      </div>

      <a href="#contact" className="text-link">
        Plan Your Journey <ArrowUpRight size={17} />
      </a>
    </div>

    <div className="experience-grid">
      {experiences.map((experience, index) => (
        <a
          href="#contact"
          className="experience-card"
          key={experience.title}
        >
          <div className="experience-image">

            <img
              src={experience.image}
              alt={experience.title}
              loading={index > 2 ? "lazy" : "eager"}
            />

            <span className="experience-duration-badge">
              {experience.duration}
            </span>

            <span className="experience-card-number">
              {String(index + 1).padStart(2, "0")}
            </span>

            <div className="experience-image-shade" />

            <span className="experience-card-arrow">
              <ArrowUpRight size={20} />
            </span>

          </div>

          <div className="experience-info">

            <span className="experience-category-label">
              {experience.category}
            </span>

            <h3>{experience.title}</h3>

            <p>{experience.subtitle}</p>

            <span className="experience-discover">
              Discover experience
              <ArrowRight size={15} />
            </span>

          </div>
        </a>
      ))}
    </div>

    <div className="experiences-bottom">
      <span>YOUR NEXT ADVENTURE BEGINS IN UGANDA.</span>

      <a href="#contact">
        Create a personalised journey
        <ArrowUpRight size={16} />
      </a>
    </div>

  </div>
</section>


      <section className="about-section section-padding" id="about">
        <div className="page-container about-grid">
          <div className="about-images">
            <div className="about-main-image">
              <img src={vehicleImage} alt="KAKU safari vehicle" />
            </div>
            <div className="about-small-image">
              <img src={lionsImage} alt="Lions in the Ugandan wilderness" />
            </div>
            <div className="about-image-note">
              <span>THE SPIRIT OF</span>
              <strong>UGANDA</strong>
            </div>
          </div>

          <div className="about-content">
            <span className="section-kicker">A JOURNEY BEYOND THE ORDINARY</span>
            <h2>
              Experience Uganda
              <em>at its most extraordinary.</em>
            </h2>

            <p className="about-lead">
              Some places are more than destinations. They are experiences
              that stay with you long after the journey ends.
            </p>

            <p>
              KAKU Tours and Travel invites you to explore Uganda through
              its remarkable landscapes, wildlife encounters and cultural
              experiences. From the foothills of the Rwenzori Mountains
              to the forests and savannahs, every journey offers something
              worth discovering.
            </p>

            <a href="#contact" className="dark-button">
              Plan Your Uganda Journey <ArrowUpRight size={17} />
            </a>

            <div className="about-signature">
              <span className="signature-line" />
              <span>DISCOVER THE REAL UGANDA</span>
            </div>
          </div>
        </div>
      </section>

      <section className="destination-section section-padding" id="destinations">
        <div className="page-container">
          <div className="destination-heading">
            <div>
              <span className="section-kicker">PLACES THAT INSPIRE</span>
              <h2>Explore Uganda's Wild Side</h2>
            </div>
            <p>
              Discover a country of extraordinary biodiversity, beautiful
              landscapes and unforgettable encounters.
            </p>
          </div>

          <div className="destination-grid">
            {destinations.map((destinationItem) => (
              <a
                href="#contact"
                className="destination-card"
                key={destinationItem.name}
              >
                <img
                  src={destinationItem.image}
                  alt={destinationItem.name}
                />
                <div className="destination-shade" />
                <span className="destination-number">
                  {destinationItem.number}
                </span>
                <div className="destination-details">
                  <h3>{destinationItem.name}</h3>
                  <p>{destinationItem.description}</p>
                  <span className="destination-explore">
                    Explore destination <ArrowUpRight size={16} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="landscape-banner" id="travel-guide">
        <img src={landscapeImage} alt="Ugandan natural landscape" />
        <div className="landscape-shade" />
        <div className="landscape-content">
          <span className="section-kicker">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>
            The beauty of Uganda
            <br />
            is waiting to be discovered.
          </h2>
          <a href="#contact" className="primary-button">
            Start Planning <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      <section className="more-experiences section-padding">
        <div className="page-container more-experiences-grid">
          <div className="more-experiences-copy">
            <span className="section-kicker">MORE THAN A SAFARI</span>
            <h2>
              Find your own
              <em>way to explore.</em>
            </h2>
            <p>
              Whether you are drawn to forest trails, boat journeys,
              cultural discovery or quiet moments in nature, Uganda
              has an experience waiting for you.
            </p>
            <a href="#contact" className="dark-button">
              Tell Us What You Love <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="more-experiences-visuals">
            <div className="more-image more-image-one">
              <img src={kazingaImage} alt="Kazinga Channel boat experience" />
              <span><Waves size={17} /> Water journeys</span>
            </div>
            <div className="more-image more-image-two">
              <img src={bigodiImage} alt="Bigodi Wetland Sanctuary" />
              <span><TreePine size={17} /> Nature discovery</span>
            </div>
            <div className="more-image more-image-three">
              <img src={cultureImage} alt="Ugandan cultural experience" />
              <span><Globe2 size={17} /> Local culture</span>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-background">
          <img src={elephantsImage} alt="Elephants in Uganda" />
          <div />
        </div>

        <div className="page-container contact-content">
          <span className="section-kicker">LET'S MAKE IT HAPPEN</span>
          <h2>
            Your Uganda story
            <em>starts with a conversation.</em>
          </h2>
          <p>
            Tell us what you would love to experience. Let's start
            planning your journey.
          </p>
          <a
            href="https://wa.me/256789842436"
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            Enquire About a Trip <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
    </>
  );
}

export default Home;
