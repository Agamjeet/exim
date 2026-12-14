import Image from 'next/image';

const BrandLogo = ({ className = '', sizes, priority = false }) => {
  return (
    <div className={`relative ${className}`}>
      <Image
        src="/bluemarg-logo-llp.jpg"
        alt="Bluemarg Shipping LLP"
        fill
        sizes={sizes}
        className="object-contain object-left"
        priority={priority}
      />
    </div>
  );
};

export default BrandLogo;
