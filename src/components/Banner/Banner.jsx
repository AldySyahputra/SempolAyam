import React from 'react';
import BannerImage from '../../assets/Banner.png';
import { GrSecure } from 'react-icons/gr';
import { IoFastFood } from 'react-icons/io5';
import { GiFoodTruck } from 'react-icons/gi';

const Banner = () => {
  return (
    <div data-aos="zoom-out" className="min-h-[550px] flex justify-center items-center py-12 sm:py-0">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          {/* Image Section */}
          <div className="flex justify-center">
            <img src={BannerImage} alt="Banner" className="max-w-[500px] h-[300px] w-full mx-auto drop-shadow-[-10px_10px_12px_rgba(0,0,0,1)] object-cover" />
          </div>

          {/* Text Detail Section */}
          <div data-aos="zoom-out" className="flex flex-col justify-center text-center sm:text-left space-y-4">
            <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-black to-primary bg-clip-text text-transparent mb-4">Nikmati Jajanan Favoritmu</h1>
            <p className="text-gray-600">Pesan dengan mudah, cepat, dan aman langsung dari rumahmu.</p>

            {/* Feature Icons */}
            <div className="flex flex-wrap justify-center sm:justify-start gap-6 mt-4">
              <div className="flex items-center gap-2">
                <GrSecure className="text-2xl text-primary" />
                <span className="text-sm">Aman</span>
              </div>
              <div className="flex items-center gap-2">
                <IoFastFood className="text-2xl text-primary" />
                <span className="text-sm">Lezat</span>
              </div>
              <div className="flex items-center gap-2">
                <GiFoodTruck className="text-2xl text-primary" />
                <span className="text-sm">Cepat</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
