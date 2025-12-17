import React, { useEffect, useState, useRef } from 'react'
import Slider from "react-slick";
import Cards from './Cards.jsx';
import axios from 'axios';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const FreeBook = () => {
  const [mounted, setMounted] = useState(false);
  const sliderRef = useRef(null);
  useEffect(() => {
    setMounted(true);
    // After mount, give slider time to initialize, then force a recalculation
    const t = setTimeout(() => {
      try { sliderRef.current?.slickGoTo(0); } catch (e) {}
    }, 80);
    return () => clearTimeout(t);
  }, []);

//fetching data from backend
   const[book, setBook] = useState([]);
  useEffect(()=> {
    const getBook = async () =>{
      try{
        const res = await axios.get('http://localhost:3000/book');
        console.log(res.data);
        const data = res.data.filter((data) => data.category === "Free")
        setBook(data);
      }
      catch(error){
        console.log(error);
      }
    };
    getBook();
  },[]);

    var settings = {
    dots: true,
    infinite: false,
    speed: 500,
      slidesToShow: 3, // desktop default (show 3 on large screens)
      slidesToScroll: 1,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
};

  return (
    <>
      <div className='max-w-screen-2xl container mx-auto md:px-20 px-4'>
        <div>
            <h1 className='font-semibold text-xl pb-2'>Free Courses</h1>
        <p>Here you can get any kind of book you want!!!</p>

        </div>
      <div>
        {mounted ? (
          <Slider key={mounted ? 'mounted' : 'idle'} ref={sliderRef} {...settings}>
            {book.map((item) => (
              <Cards item={item} key={item.id} />
            ))}
          </Slider>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {book.map((item) => (
              <Cards item={item} key={item.id} />
            ))}
          </div>
        )}
      </div>
      </div>
    </>
    
  )

}

export default FreeBook
