import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

interface Deal {
  id: number;
  title: string;
  discount: string;
  image: string;
}

export default function DealSlider() {

  const deals: Deal[] = [
    {
      id: 1,
      title: "Men Topwear",
      discount: "Flat 60% OFF",
      image:
        "https://images.unsplash.com/photo-1745395436364-ed85bc5ea4aa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8TWVuJTIwVG9wd2VhciUyMGNsb3RoZXN8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 2,
      title: "Women Saree",
      discount: "Up to 70% OFF",
      image:
        "https://images.unsplash.com/photo-1588140686379-1b76a52103dc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2FyaXxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 3,
      title: "Luxury Sofa & Furniture Deals",
      discount: "Flat 50% OFF",
      image:
        "https://images.unsplash.com/photo-1742533580278-0ca91555ed54?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8THV4dXJ5JTIwU29mYSUyMCUyNiUyMEZ1cm5pdHVyZSUyMERlYWxzfGVufDB8fDB8fHww",
    },
    {
      id: 4,
      title: "Footwear",
      discount: "Min 40% OFF",
      image:
        "https://plus.unsplash.com/premium_photo-1682435561654-20d84cef00eb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fEZvb3R3ZWFyfGVufDB8fDB8fHww",
    },
    {
      id: 5,
      title: "Women Western Collection",
      discount: "Flat 65% OFF",
      image:
        "https://images.unsplash.com/photo-1768033976309-b236cbd34509?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8V29tZW4lMjBXZXN0ZXJuJTIwQ29sbGVjdGlvbnxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 6,
      title: "Kitchen & Dining Essentials",
      discount: "Up to 55% OFF",
      image:
        "https://plus.unsplash.com/premium_photo-1716112777643-abf34ef79ee4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8a2l0Y2hlbiUyMCUyNiUyMGRpbmluZyUyMGVzc2VudGlhbHN8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 7,
      title: "Watches & Accessories",
      discount: "Flat 45% OFF",
      image:
        "https://plus.unsplash.com/premium_photo-1728759439385-aed7375d1d4f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fFdhdGNoZXMlMjAlMjYlMjBBY2Nlc3Nvcmllc3xlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 8,
      title: "Women Jewellery Collection",
      discount: "Up to 75% OFF",
      image:
        "https://images.unsplash.com/photo-1721807644561-9efcabee5c42?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fFdvbWVuJTIwSmV3ZWxsZXJ5JTIwQ29sbGVjdGlvbnxlbnwwfHwwfHx8MA%3D%3D",
    },
    {
      id: 9,
      title: "Home Decor",
      discount: "Flat 50% OFF",
      image:
        "https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fEhvbWUlMjBEZWNvcnxlbnwwfHwwfHx8MA%3D%3D",
    },
  ];

  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    speed: 12000,
    cssEase: "linear",
    swipe: false,
    draggable: false,
    arrows: false,
    pauseOnHover: false,
    pauseOnFocus: false,

    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 480,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="py-10 px-4 lg:px-20 bg-gray-50 overflow-hidden">

      <Slider {...settings}>
        {deals.map((item) => (
          <div key={item.id} className="px-3">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">

              <img
                src={item.image}
                alt={item.title}
                className="h-48 w-full object-cover"
              />

              <div className="p-4 text-center">
                <h3 className="font-semibold text-sm">
                  {item.title}
                </h3>
                <p className="text-red-500 font-bold mt-1">
                  {item.discount}
                </p>
              </div>

            </div>
          </div>
        ))}
      </Slider>

    </div>
  );
}