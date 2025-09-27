import video from '../assets/video1.mp4'; 
import Thunderstorm from '../assets/thunderstorm.gif';
import Rain from '../assets/rain.gif';
import SnowDay from '../assets/snow.gif';
import ClearDay from '../assets/clear-day.gif';
import ClearNight from '../assets/clear-night.gif';
import CloudyDay from '../assets/cloudy-day.gif';
import CloudyNight from '../assets/cloudy-night.gif';
import Haze from '../assets/haze.gif';

const WeatherBackground = ({condition}) => { 
    const gifs = { Thunderstorm,
        Drizzle: Rain,
        Rain, 
        Snow: SnowDay,
        Clear: {day: ClearDay, night: ClearNight},
        Clouds: {day: CloudyDay, night: CloudyNight},
        Mist: Haze,
        Smoke: Haze, 
        Haze,
        Fog: Haze,
        default: video
    };
    
const getBackground = () => {
  if (!condition) return gifs.default;

  const weatherType = condition.main;
  const asset = gifs[weatherType];

  if (!asset) return gifs.default;

  if (typeof asset === 'object' && asset.day && asset.night) {
    return condition.isDay ? asset.day : asset.night;
  }

  return asset;
};
  

const background = getBackground(); 
    return (
        <div className="fixed inset-0 z-[-1] min-w-screen h-screen overflow-hidden">
  {background === video ? (
  <div className="fixed inset-0 z-[-1] min-w-screen h-screen overflow-hidden">
  <video autoPlay loop muted className="min-w-screen h-screen object-cover">
    <source src={video} type="video/mp4" />
  </video>
</div>

  ) : (
    <img
      src={background}
      alt="Weather-bg"
      className="min-w-screen h-screen object-cover opacity-20 pointer-events-none"
    />
  )}
</div>

        )
};
export default WeatherBackground;