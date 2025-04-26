import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/common/Footer";
import "../assets/styles/Itinerary.css";

const Itinerary = () => {
  const [showPackages, setShowPackages] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);

  const [departFrom, setDepartFrom] = useState("New Delhi");
  const [goingTo, setGoingTo] = useState("Ladakh");
  const [travelMonth, setTravelMonth] = useState("Any Month");

  const [formDepartFrom, setFormDepartFrom] = useState(departFrom);
  const [formGoingTo, setFormGoingTo] = useState(goingTo);
  const [formTravelMonth, setFormTravelMonth] = useState(travelMonth);

  

  const generatePackages = (depart, going, month) => {
    const calculatePrice = (base) => {
      if (month === "June" || month === "July") {
        return Math.round(base * 1.2).toLocaleString("en-IN");
      } else if (month === "August") {
        return Math.round(base * 1.1).toLocaleString("en-IN");
      }
      return base.toLocaleString("en-IN");
    };

    return [
      {
        id: 1,
        title: `Beautiful ${going} With Scenic Views (Standard)`,
        image:
          "https://imgcld.yatra.com/ytimages/image/upload/t_holidays_srplist_desktop_hc/v1118466614/MarketPlaceHolidays/India/Jammu%20and%20Kashmir/Leh/Shanti_Stupa_TqTndj.jpg",
        nights: 4,
        days: 5,
        seller: depart === "New Delhi" ? "Yatra" : "Local Seller",
        destinations: [`${going} (4N)`],
        price: calculatePrice(22290),
        inclusions: ["Meals", "Hotel", "Transfer", "Sightseeing"],
        description:
          "A beautiful journey to Ladakh with scenic views, including meals, transfers, and sightseeing.",
      },
      {
        id: 2,
        title: `${going} & Valley Experience`,
        image:
          "https://imgcld.yatra.com/ytimages/image/upload/t_holidays_srplist_desktop_hc/v1578300574/Hotel/Leh/00177115/17303561_1_IVXjrOhUr8Y26uUZ4N4Fcw-1024x571_0LjOAb.jpg",
        nights: 5,
        days: 6,
        seller: "ANEX HOLIDAYS",
        destinations: [`${going} (2N)`, "Valley Stay (2N)", `${going} (1N)`],
        price: calculatePrice(25734),
        inclusions: ["Meals", "Hotel", "Transfer", "Sightseeing"],
        description:
          "Explore the beauty of Ladakh and its valley with stunning views and top-notch accommodations.",
      },
      {
        id: 3,
        title: `${going} Adventure Tour`,
        image:
          "https://imgcld.yatra.com/ytimages/image/upload/t_holidays_srplist_desktop_hc/v1578300574/Hotel/Leh/00177115/17303561_1_IVXjrOhUr8Y26uUZ4N4Fcw-1024x571_0LjOAb.jpg",
        nights: 6,
        days: 7,
        seller: "Adventure Tours",
        destinations: [`${going} (3N)`, "Mountain Stay (2N)", "Lake View (1N)"],
        price: calculatePrice(32500),
        inclusions: ["Breakfast", "AC Hotel", "Sightseeing", "Permits"],
        description:
          "A thrilling adventure tour to Ladakh, including mountain stays and lake views.",
      },
      {
        id: 4,
        title: `Premium ${going} Experience`,
        image:
          "https://imgcld.yatra.com/ytimages/image/upload/t_holidays_srplist_desktop_hc/v2125334521/MarketPlaceHolidays/India/Jammu and Kashmir/Ladakh/Pangong_Lake_ExkKPu.jpeg",
        nights: 5,
        days: 6,
        seller: "Luxury Travels",
        destinations: [
          `${going} (2N)`,
          "Resort Stay (2N)",
          "Premium View (1N)",
        ],
        price: calculatePrice(45999),
        inclusions: ["All Meals", "Luxury Stay", "Private Transfer"],
        description:
          "A luxurious experience in Ladakh with resort stays, premium views, and private transfers.",
      },
    ];
  };

  const handleSearch = () => {
    setDepartFrom(formDepartFrom);
    setGoingTo(formGoingTo);
    setTravelMonth(formTravelMonth);
    const newPackages = generatePackages(
      formDepartFrom,
      formGoingTo,
      formTravelMonth
    );
    setShowPackages(true);
  };

  const handlePackageClick = (pkg) => {
    setSelectedPackage(pkg);
    setShowDetails(true);
  };

  return (
    <>
      <Header />
      <div className="itinerary-container">
        {!showDetails ? (
          <>
            <div className="search-section">
              <div className="filter-card">
                <div className="search-filters">
                  <div className="filter-group">
                    <label>Depart From</label>
                    <div className="input-field">
                      <input
                        type="text"
                        value={formDepartFrom}
                        onChange={(e) => setFormDepartFrom(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="filter-group">
                    <label>Going To</label>
                    <div className="input-field">
                      <input
                        type="text"
                        value={formGoingTo}
                        onChange={(e) => setFormGoingTo(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="filter-group">
                    <label>Month of Travel</label>
                    <div className="select-field">
                      <select
                        value={formTravelMonth}
                        onChange={(e) => setFormTravelMonth(e.target.value)}
                      >
                        <option>Any Month</option>
                        <option>June</option>
                        <option>July</option>
                        <option>August</option>
                      </select>
                    </div>
                  </div>
                  <div className="filter-group">
                    <button className="search-btn" onClick={handleSearch}>
                      Search Packages
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {showPackages && (
              <div className="package-grid">
                {generatePackages(departFrom, goingTo, travelMonth).map(
                  (pkg) => (
                    <div
                      key={pkg.id}
                      className="package-card"
                      onClick={() => handlePackageClick(pkg)}
                    >
                      <div className="card-media">
                        <img src={pkg.image} alt={pkg.title} />
                      </div>
                      <div className="card-content">
                        <h3 className="package-title">{pkg.title}</h3>
                        <div className="package-meta">
                          <span className="duration">
                            {pkg.nights}N / {pkg.days}D
                          </span>
                          <span className="seller">{pkg.seller}</span>
                        </div>
                        <div className="price-section">
                          <div className="price-block">
                            <span className="price">₹{pkg.price}</span>
                            <span className="price-note">per person</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
            )}
          </>
        ) : (
          selectedPackage && (
            <div className="package-details">
              <div className="package-detail-header">
                <h2>{selectedPackage.title}</h2>
              </div>
              <div className="package-detail-body">
                <img src={selectedPackage.image} alt={selectedPackage.title} />
                <p>{selectedPackage.description}</p>
                <div className="detail-price">
                  <span className="price">₹{selectedPackage.price}</span>
                  <span className="price-note">per person</span>
                </div>
                <div className="inclusions">
                  <h3>Inclusions</h3>
                  <ul>
                    {selectedPackage.inclusions.map((inc, i) => (
                      <li key={i}>{inc}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <button
                className="book-now-btn"
                onClick={() => alert("Redirecting to booking...")}
              >
                Book Now
              </button>
              <button
                className="back-btn"
                onClick={() => setShowDetails(false)}
              >
                Back to Packages
              </button>
            </div>
          )
        )}
      </div>
      <Footer />
    </>
  );
};

export default Itinerary;
