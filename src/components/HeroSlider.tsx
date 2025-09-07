import type { EmblaOptionsType } from 'embla-carousel';
import Autoplay from 'embla-carousel-autoplay';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { FC } from 'react';
import drone_2 from '/img/dji-slider-2.webp';
import drone_3 from '/img/dji-slider-3.webp';
import drone_4 from '/img/dji-slider-4.webp';
import drone_1 from '/img/dji-slider.webp';

type categoryItem = {
  image: string;
  alt: string;
};

const categoryBanners: categoryItem[] = [
  {
    image: drone_1,
    alt: 'Drone 1',
  },
  {
    image: drone_2,
    alt: 'Drone 2',
  },
  {
    image: drone_3,
    alt: 'Drone 3',
  },
  {
    image: drone_4,
    alt: 'Drone 4',
  },
];

const OPTIONS: EmblaOptionsType = {
  loop: true,
  align: 'center',
  slidesToScroll: 1,
};
const SLIDE_COUNT = 4;
const SLIDES = Array.from(Array(SLIDE_COUNT).keys());

export const HeroSlider: FC = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(OPTIONS, [
    Autoplay({
      delay: 3500,
      stopOnInteraction: false,
    }),
  ]);

  const scrollPrev = () => {
    if (emblaApi) emblaApi.scrollPrev();
  };

  const scrollNext = () => {
    if (emblaApi) emblaApi.scrollNext();
  };

  return (
    <div className="relative overflow-hidden rounded-2xl shadow-2xl">
      <div className="flex transition-transform duration-500 ease-in-out">
        <div
          className="embla w-full overflow-hidden"
          ref={emblaRef}
        >
          <div className="embla__container flex">
            {SLIDES.map((index) => (
              <div
                className="embla__slide w-full flex-[0_0_100%]"
                key={index}
              >
                <img
                  src={categoryBanners[index].image}
                  alt={categoryBanners[index].alt}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        <button
          className="absolute top-1/2 left-4 -translate-y-1/2 cursor-pointer rounded-full bg-white/30 p-2 text-gray-800 shadow-md transition duration-300 ease-in-out hover:scale-105 hover:bg-white/50"
          onClick={scrollPrev}
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          className="absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer rounded-full bg-white/30 p-2 text-gray-800 shadow-md transition duration-300 ease-in-out hover:scale-105 hover:bg-white/50"
          onClick={scrollNext}
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};
