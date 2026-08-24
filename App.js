import React from "react";
import ReactDOM from "react-dom/client";

// Header
// -logo
// -navbar items
// body
// footer
const Header = () => {
  return (
    <div className="header">
      <div className="logo-container">
        <img
          className="logo"
          src="https://t3.ftcdn.net/jpg/03/18/06/54/360_F_318065453_6IYnxkx8xA51PlucgYU8LzdydKUoo2bk.jpg"
        />
      </div>
      <div className="navbar">
        <ul>
          <li>About us</li>
          <li>Conatct us</li>
          <li>Home</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  );
};
const restaurants = [
  {
    info: {
      id: "231425",
      name: "Second Wife A Musical Restaurant",
      cloudinaryImageId:
        "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/18/b8587168-b12b-48d7-afb0-3592acf15721_231425.jpg",
      locality: "Gonda - Utraula Road",
      areaName: "Jhanjhari Block",
      costForTwo: "₹300 for two",
      cuisines: ["North Indian", "Mughlai", "Chinese", "Afghani", "Fast Food"],
      avgRating: 3.8,
      parentId: "179742",
      avgRatingString: "3.8",
      totalRatingsString: "2.5K+",
      sla: {
        deliveryTime: 32,
        lastMileTravel: 1.8,
        serviceability: "SERVICEABLE",
        slaString: "30-40 mins",
        lastMileTravelString: "1.8 km",
        iconType: "ICON_TYPE_EMPTY",
      },
      availability: {
        nextCloseTime: "2026-08-14 23:00:00",
        opened: true,
      },
      badges: {},
      isOpen: true,
      type: "F",
      badgesV2: {
        entityBadges: {
          imageBased: {},
          textBased: {},
          textExtendedBadges: {},
        },
      },
      aggregatedDiscountInfoV3: {
        header: "70% OFF",
        subHeader: "UPTO ₹130",
      },
      differentiatedUi: {
        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
        differentiatedUiMediaDetails: {
          lottie: {},
          video: {},
        },
      },
      reviewsSummary: {},
      displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
      restaurantOfferPresentationInfo: {},
      externalRatings: {
        aggregatedRating: {
          rating: "--",
        },
      },
      ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
    },
    analytics: {
      context: "seo-data-02efa149-96e9-4e56-8bd8-21625cf92dce",
    },
    cta: {
      link: "https://www.swiggy.com/city/gonda/second-wife-a-musical-restaurant-utraula-road-jhanjhari-block-rest231425",
      type: "WEBLINK",
    },
  },
  {
    info: {
      id: "180630",
      name: "Zayka Restaurant",
      cloudinaryImageId: "gqnvoget58oxeafnkd0m",
      locality: "Malviya Nagar",
      areaName: "Jhanjhari Block",
      costForTwo: "₹349 for two",
      cuisines: ["Mughlai", "Afghani"],
      avgRating: 4.1,
      parentId: "229731",
      avgRatingString: "4.1",
      totalRatingsString: "4.5K+",
      sla: {
        deliveryTime: 23,
        lastMileTravel: 1.8,
        serviceability: "SERVICEABLE",
        slaString: "20-25 mins",
        lastMileTravelString: "1.8 km",
        iconType: "ICON_TYPE_EMPTY",
      },
      availability: {
        nextCloseTime: "2026-08-14 22:45:00",
        opened: true,
      },
      badges: {
        imageBadges: [
          {
            imageId: "android/static-assets/icons/big_rx.png",
            description: "bolt!",
          },
        ],
        textExtendedBadges: [
          {
            iconId: "Akash/Listing%20badge.png",
            shortDescription: "Price Match Promise",
            fontColor: "#7E808C",
          },
        ],
      },
      isOpen: true,
      type: "F",
      badgesV2: {
        entityBadges: {
          imageBased: {
            badgeObject: [
              {
                attributes: {
                  description: "bolt!",
                  imageId: "android/static-assets/icons/big_rx.png",
                },
              },
            ],
          },
          textBased: {},
          textExtendedBadges: {
            badgeObject: [
              {
                attributes: {
                  description: "",
                  fontColor: "#7E808C",
                  iconId: "Akash/Listing%20badge.png",
                  shortDescription: "Price Match Promise",
                },
              },
            ],
          },
        },
      },
      aggregatedDiscountInfoV3: {
        header: "₹300 OFF",
        subHeader: "ABOVE ₹1499",
        discountTag: "FLAT DEAL",
      },
      differentiatedUi: {
        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
        differentiatedUiMediaDetails: {
          lottie: {},
          video: {},
        },
      },
      reviewsSummary: {},
      displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
      restaurantOfferPresentationInfo: {},
      externalRatings: {
        aggregatedRating: {
          rating: "--",
        },
      },
      ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
    },
    analytics: {
      context: "seo-data-02efa149-96e9-4e56-8bd8-21625cf92dce",
    },
    cta: {
      link: "https://www.swiggy.com/city/gonda/zayka-restaurant-malviya-nagar-jhanjhari-block-rest180630",
      type: "WEBLINK",
    },
  },
  {
    info: {
      id: "413083",
      name: "Second Wife Restaurant",
      cloudinaryImageId: "487ba66cff9e79b36bba6b39b1c84bb5",
      locality: "Housing Colony",
      areaName: "Neel Kanth Tower",
      costForTwo: "₹400 for two",
      cuisines: ["Mughlai", "Chinese", "Fast Food", "Afghani"],
      avgRating: 4.2,
      parentId: "13721",
      avgRatingString: "4.2",
      totalRatingsString: "1.8K+",
      sla: {
        deliveryTime: 36,
        lastMileTravel: 4.1,
        serviceability: "SERVICEABLE",
        slaString: "35-45 mins",
        lastMileTravelString: "4.1 km",
        iconType: "ICON_TYPE_EMPTY",
      },
      availability: {
        nextCloseTime: "2026-08-14 23:00:00",
        opened: true,
      },
      badges: {
        imageBadges: [
          {
            imageId: "v1695133679/badges/Pure_Veg111.png",
            description:
              "Serves only 100% vegetarian food, with no non-veg items.",
          },
        ],
      },
      isOpen: true,
      type: "F",
      badgesV2: {
        entityBadges: {
          imageBased: {
            badgeObject: [
              {
                attributes: {
                  description:
                    "Serves only 100% vegetarian food, with no non-veg items.",
                  imageId: "v1695133679/badges/Pure_Veg111.png",
                  theme: "",
                },
              },
            ],
          },
          textBased: {},
          textExtendedBadges: {},
        },
      },
      aggregatedDiscountInfoV3: {
        header: "70% OFF",
        subHeader: "UPTO ₹130",
      },
      differentiatedUi: {
        displayType: "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
        differentiatedUiMediaDetails: {
          lottie: {},
          video: {},
        },
      },
      reviewsSummary: {},
      displayType: "RESTAURANT_DISPLAY_TYPE_DEFAULT",
      restaurantOfferPresentationInfo: {},
      externalRatings: {
        aggregatedRating: {
          rating: "--",
        },
      },
      ratingsDisplayPreference: "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
    },
    analytics: {
      context: "seo-data-02efa149-96e9-4e56-8bd8-21625cf92dce",
    },
    cta: {
      link: "https://www.swiggy.com/city/gonda/second-wife-restaurant-housing-colony-neel-kanth-tower-rest413083",
      type: "WEBLINK",
    },
  },
];
const RestuCard = ({ info }) => {
  const {restaurants}=info
  // DESTRUCTING -({resName,cusine})<=> const {resName,cusine}=props; <=>( const resname=props.resname  , const cusine=props.cuisine)
  // child component props ko as an object leta hai js object hai props and js ko hm {} isk eandr likhte in jsx
  return (
    <div className="body">
      <div className="restucard" style={{ backgroundColor: "#f0f0f0" }}>
        <img
          className="cardimg"
          src={
            "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" +
            info.cloudinaryImageId
          }
        />
        <h3>{info.name}</h3>
        <h4>{info.cuisines.join(", ")}</h4>
        <h4>{info.avgRatingString} ⭐</h4>
        <h4>{info.sla.slaString}</h4>
      </div>
    </div>
  );
};
const RestuContainer = () => {
  return (
    <div className="restu-box">
      {restaurants.map((restaurant) => {
        return <RestuCard  key={restaurant.info.id} info={restaurant.info} />;
      })}
      {/* props paas kr rahe and child isko as an object lega */}
      {/* <RestuCard
        resName="Meghana Foods"
        cuisine="Biryani ,Dal Tadka,Fast Food"
      />
      <RestuCard resName="KFC" cuisine="Burger,Chicken Fry,Chicken wings" /> */}
    </div>
  );
};
const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <RestuContainer />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<AppLayout />);
