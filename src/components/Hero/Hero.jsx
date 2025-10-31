'use client';

import './hero.css';
import Image from 'next/image';
import { useState, useEffect } from 'react';

const Hero = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 998);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="hero">
      <div className="hero__textContainer">
        <h1 className="hero__title">iPhone 17 Pro</h1>
        <p className="hero__subtitle">All out Pro.</p>

        <div className="hero__links">
          <a href="#" className="button__learnMore">
            Learn More
          </a>
          <a href="#" className={`button__buy ${['button__buy--outline']}`}>
            Buy
          </a>
        </div>

      </div>

      <figure
        className="hero__imageContainer"
        role="img"
        aria-label="iPhone 17 Pro in cosmic orange finish, Pro Fusion camera system, 3 lenses, microphone, flash"
      >
        {isMobile ? (
          <Image
            src="/img/hero/hero_iphone_17_pro_mobile.jpg"
            alt="Moble hero Image"
            layout="fill"
            objectFit="cover"
            priority
            quality={100}
          />
        ) : (
          <Image
            src="/img/hero/hero_iphone_17_pro.jpg"
            alt="Hero Image"
            layout="fill"
            objectFit="cover"
            priority
            quality={100}
          />
        )}
      </figure>
    </div>
  );
};

export default Hero;
