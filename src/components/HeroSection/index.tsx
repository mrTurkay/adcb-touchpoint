'use client';

import { useRouter } from 'next/navigation';
import Slider from '@/components/Slider';

interface HeroBanner {
  category: string;
  title: string;
  description: string;
  cta: string;
  image?: string;
  bgImage: string;
  link?: string;
}

interface HeroSectionProps {
  banners: HeroBanner[];
  onDownloadClick?: () => void;
}

export default function HeroSection({
  banners,
  onDownloadClick,
}: HeroSectionProps) {
  const router = useRouter();

  const handleBannerClick = (banner: HeroBanner) => {
    if (banner.link) {
      router.push(banner.link);
    } else if (onDownloadClick) {
      onDownloadClick();
    }
  };

  return (
    <div className="w-full h-[85svh] md:h-[85svh] min-h-[550px] md:min-h-[600px] max-h-[700px] md:max-h-[800px] overflow-hidden">
      <Slider showArrows={false}>
        {banners.map((banner, index) => (
          <div
            key={index}
            className="w-full h-[85svh] md:h-[85svh] min-h-[550px] md:min-h-[600px] max-h-[700px] md:max-h-[800px] flex flex-col justify-center text-white relative"
          >
            {/* Background Image */}
            <img
              src={banner.bgImage}
              alt=""
              className="absolute inset-0 w-full h-full object-cover -z-10"
            />

            {/* Content Container */}
            <div className="absolute inset-0 flex items-start pt-24 md:pt-0 md:items-center justify-between px-6 md:px-12 pad-65-lg">
              {/* Left Content */}
              <div className="max-w-xl">
                <img
                  src="/hero-touchpoints.png"
                  alt={banner.category}
                  className="w-[100px] h-auto mb-3 md:mb-4"
                />
                <h1 className="heading-hero text-white mb-4 md:mb-6">
                  {banner.title}
                </h1>
                <p className="font-dm text-body-lg leading-[24px] md:leading-[26px] mb-6 md:mb-8 max-w-md">
                  {banner.description}
                </p>
                <div>
                  <button
                    onClick={() => handleBannerClick(banner)}
                    className="flex items-center justify-center w-[345px] h-16 px-8 py-6 text-white font-medium rounded-[32px] gap-2 hover:opacity-90 transition-opacity bg-[linear-gradient(89.99deg,#680C61_-18.69%,#D10057_33.57%,#DF0041_54.95%,#FF5B51_95%)] shadow-[0px_0px_6px_-3px_rgba(0,0,0,0.16),0px_12px_18px_-8px_rgba(0,0,0,0.08)]"
                  >
                    {banner.cta}
                  </button>
                </div>
              </div>

              {/* Right Image - Desktop only (Left in RTL) */}
              {banner.image && (
                <div className="hidden md:block absolute ltr:right-12 ltr:lg:right-16 rtl:left-12 rtl:lg:left-16 top-16 lg:top-20">
                  <img
                    src={banner.image}
                    alt="App preview"
                    className="w-[420px] lg:w-[500px] xl:w-[580px] h-auto object-contain"
                  />
                </div>
              )}
            </div>

            {/* Mobile Phone Image - Bottom positioned */}
            {banner.image && (
              <div className="md:hidden absolute bottom-0 ltr:left-[45%] rtl:right-[45%] ltr:-translate-x-1/2 rtl:translate-x-1/2 translate-y-[25%] z-5">
                <img
                  src={banner.image}
                  alt="App preview"
                  className="w-[280px] h-auto object-contain"
                />
              </div>
            )}
          </div>
        ))}
      </Slider>
    </div>
  );
}
