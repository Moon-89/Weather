import React from 'react';
import windIcon from '../assets/wind.jpg';
import humidityIcon from '../assets/humidity.jpg';
import visibilityIcon from '../assets/visibility.jpg';  
import sunriseIcon from '../assets/sunrise.jpg';
import sunsetIcon from '../assets/sunset.jpg';

// ✅ Fix: Add `function` or `const` for Icon component
const Icon = ({ src, alt, className }) => (
  <img src={src} alt={alt} className={`h-8 w-8 inline-block ${className}`} />
);

// ✅ Export individual icons
export const WindIcon = () => <Icon src={windIcon} alt="Wind" className="animate-icon svg-hover" />;
export const HumidityIcon = () => <Icon src={humidityIcon} alt="Humidity" className="powerful-pulse svg-hover" />;
export const VisibilityIcon = () => <Icon src={visibilityIcon} alt="Visibility" className="powerful-pulse svg-hover" />;
export const SunriseIcon = () => <Icon src={sunriseIcon} alt="Sunrise" className="powerful-pulse svg-hover" />;
export const SunsetIcon = () => <Icon src={sunsetIcon} alt="Sunset" className="powerful-pulse svg-hover" />;
