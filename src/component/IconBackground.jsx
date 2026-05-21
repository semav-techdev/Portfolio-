import { faCode, faLaptopCode, faDatabase, faFileCode  ,faCodeBranch} from '@fortawesome/free-solid-svg-icons';
import { faPhp, faJs, faReact, faHtml5, faCss3Alt, faPython,faGithub } from '@fortawesome/free-brands-svg-icons';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
 
export default function IconBackground() {
  // Position configuration - organized by placement strategy
  const POSITIONS = {
    // Corners
    topLeft: {
      position: 'top-10 left-10',
      animation: 'rotate'
    },
    topRight: {
      position: 'top-10 right-10',
      animation: 'float'
    },
    bottomLeft: {
      position: 'bottom-10 left-10',
      animation: 'float'
    },
    bottomRight: {
      position: 'bottom-20 right-10',
      animation: 'float'
    },
 
    // Sides (mobile-responsive)
    leftCenter: {
      position: 'top-1/2 left-1/4 hidden md:block',
      animation: 'rotate'
    },
    rightCenter: {
      position: 'top-1/2 right-1/4',
      animation: 'float'
    },
    center:{
        position: 'bottom-10 left-1/2 transform -translate-x-1/2 -translate-y-1/2',
    },
 
    // Top variants
    topCenter: {
      position: 'top-10 right-2/3 md:right-40',
      animation: 'float'
    },
    topMidRight: {
      position: 'top-1/3 right-16',
      animation: 'float'
    },
    topMidLeft: {
        position: 'top-1/3 left-16',
        animation: 'float'
    },
    bottomMidRight: {
        position: 'bottom-1/3 right-16',
        animation: 'float'
    },
    bottomMidLeft: {
        position: 'bottom-1/3 left-16',
        animation: 'float'
    }


  };
 
  // Icon configuration - easy to read and modify
  const icons = [
    {
      icon: faReact,
      size: 'text-4xl md:text-6xl',
      ...POSITIONS.topLeft,
      label: 'React'
    },
    {
      icon: faCss3Alt,
      size: 'text-5xl md:text-7xl',
      ...POSITIONS.topMidRight,
      label: 'CSS3'
    },
    {
      icon: faHtml5,
      size: 'text-3xl md:text-5xl',
      ...POSITIONS.topCenter,
      label: 'HTML5'
    },
    {
      icon: faCode,
      size: 'text-3xl md:text-5xl',
      ...POSITIONS.leftCenter,
      label: 'Code'
    },
    {
      icon: faDatabase,
      size: 'text-4xl md:text-6xl',
      ...POSITIONS.bottomRight,
      label: 'Database'
    },
    {
      icon: faLaptopCode,
      size: 'text-2xl md:text-4xl',
      ...POSITIONS.bottomLeft,
      label: 'Development'
    },
    {
      icon: faPython,
      size: 'text-5xl md:text-7xl',
      ...POSITIONS.rightCenter,
      label: 'Python'
    },
    {
      icon: faCodeBranch,
      size: 'text-4xl md:text-6xl',
      ...POSITIONS.topMidLeft,
      label: 'Git'
    },
    {
      icon: faGithub,
      size: 'text-4xl md:text-6xl',
      ...POSITIONS.center,
      label: 'GitHub'
    }
  ];
 
  // Animation variants for cleaner code
  const getAnimation = (animationType) => {
    const animations = {
      rotate: {
        animate: { rotate: [0, 360] },
        transition: { duration: 20, ease: 'linear', repeat: Infinity }
      },
      float: {
        animate: { y: [0, -15, 0] },
        transition: { duration: 6, ease: 'easeInOut', repeat: Infinity }
      }
    };
    return animations[animationType] || animations.float;
  };
 
  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* Animated background layer */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden p-6 md:p-0">
        {icons.map((item, index) => (
          <motion.div
            key={item.label}
            className={`absolute ${item.position} text-white opacity-10 ${item.size}`}
            {...getAnimation(item.animation)}
            style={{
              willChange: 'transform'
            }}
          >
            <FontAwesomeIcon icon={item.icon} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
 
