import React from 'react';
import Image1 from '../../assets/Jajanan.png';
import Image2 from '../../assets/Famale.png';
import Image3 from '../../assets/Male.png';
import Slider from 'react-slick';

const ImageList = [
  {
    id: 1,
    image: Image1,
    title: 'Jajanan',
    descripsion:
      'Semua yang Anda butuhkan untuk kuliner pagi dan malam ada di sini. Dari aneka minuman segar seperti Es Teh Hijau, Es Teh Poci Es Cappuccino, Good Day Freeze, dan Es Jeruk Peras, sehingga jajanan hits lainnya seperti Sempol Ayam, Citul Ayam dan Corndog bisa Anda temukan di pinggir jalan. Cicipi lezatnya Corndog berbagai rasa dan nikmati kelezatan Sempol Ayam, Citul Ayam.',
  },
  {
    id: 2,
    image: Image2,
    title: 'Beli Sempol Sedap, Yuk!',
    descripsion: 'Senangnya sore ditemani jajanan favorit, sempol ayam, citul ayam dan corndog. 🍢✨ Beli sempol sedap, yuk!',
  },
  {
    id: 3,
    image: Image3,
    title: 'Beli Teh Poci, Yuk!',
    descripsion: 'Teh poci yang segar, nikmat, dan manis. 🍵✨ Beli teh poci, yuk!',
  },
];

const Hero = () => {
  var settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    cssEase: 'ease-in-out',
    pauseOnHover: false,
    pauseOnFocus: true,
  };

  return (
    <div className="relative over-hidden min-h-[550px] sm:min-h-[650px] bg-gray-300 flex justify-center items-center dark:bg-gray-950 dark:text-white duration-200">
      {/* Background Pattern */}
      <div
        className="w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] 
                   md:w-[550px] md:h-[550px] lg:w-[700px] lg:h-[700px] bg-primary/40 absolute -top-1/2 -left-1 rounded-3xl rotate-45 -z-9"
      ></div>

      {/* Hero Section */}
      <div className="container pb-8 sm:pb-0">
        <Slider {...settings}>
          {ImageList.map((data) => (
            <div key={data.id}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center top-10">
                {/* Text Content Section */}
                <div className="flex flex-col justify-center gap-4 pt-8 sm:pt-0 text-center sm:text-left order-2 sm:order-1 relative z-10 -top-10">
                  <h1 data-aos="zoom-out" data-aos-duration="500" data-aos-once="true" className="text-3xl sm:text-5xl font-bold">
                    {data.title}
                  </h1>
                  <p data-aos="zoom-out" data-aos-duration="500" data-aos-once="true" className="text-sm sm:text-base">
                    {data.descripsion}
                  </p>
                  <div data-aos="zoom-out" data-aos-duration="500" data-aos-once="true">
                    <button className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-2 px-4 rounded-full">Pesan Sekarang</button>
                  </div>
                </div>
                {/* Image Section */}
                <div data-aos="zoom-out" data-aos-duration="500" data-aos-once="true" className="order-1 sm:order-2 flex justify-center">
                  <img src={data.image} alt={data.title} className="w-[220px] h-[220px] sm:w-[450px] sm:h-[450px] sm:scale-105 lg:scale-120 object-contain mx-auto" />
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Hero;
