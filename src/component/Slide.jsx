import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Navigation, Pagination } from 'swiper/modules';

const Slide = () => {
  return (
    <>
      <div className="slide">
        <div className="inner">
          <Swiper
            slidesPerView={2}
            spaceBetween={20}
            navigation={true}
            loop={true}
            pagination={true}
            modules={[Navigation, Pagination]}
            className="mainSlide">
            <SwiperSlide>
              <a href="#"><img src="/slide_01.jpg" alt="슬라이드1" /></a>
            </SwiperSlide>
            <SwiperSlide>
              <a href="#"><img src="/slide_02.jpg" alt="슬라이드2" /></a>
            </SwiperSlide>
            <SwiperSlide>
              <a href="#"><img src="/slide_03.jpg" alt="슬라이드3" /></a>
            </SwiperSlide>
            <SwiperSlide>
              <a href="#"><img src="/slide_04.jpg" alt="슬라이드4" /></a>
            </SwiperSlide>
            <SwiperSlide>
              <a href="#"><img src="/slide_05.jpg" alt="슬라이드5" /></a>
            </SwiperSlide>
            <SwiperSlide>
              <a href="#"><img src="/slide_06.jpg" alt="슬라이드6" /></a>
            </SwiperSlide>
          </Swiper>
        </div>
      </div>
    </>
  )
}
export default Slide;