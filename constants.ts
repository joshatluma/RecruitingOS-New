import { Job, Benefit } from './types';

export const JOBS: Job[] = [
  // Research
  { id: '1', title: 'Research Scientist, Foundation Models', department: 'Research', team: 'Foundation Models', location: 'San Francisco, CA', type: 'Full-time' },
  { id: '2', title: 'Research Engineer, 3D Generative AI', department: 'Research', team: '3D Vision', location: 'Remote / SF', type: 'Full-time' },
  { id: '3', title: 'Deep Learning Researcher', department: 'Research', team: 'Optimization', location: 'London, UK', type: 'Full-time' },
  
  // Product (Engineering fallbacks)
  { id: '4', title: 'Senior Graphics Engineer', department: 'Product', team: 'Rendering', location: 'San Francisco, CA', type: 'Full-time' },
  { id: '5', title: 'Full Stack Engineer, Platform', department: 'Product', team: 'Product Engineering', location: 'New York, NY', type: 'Full-time' },
  { id: '6', title: 'Infrastructure Engineer', department: 'Product', team: 'Compute', location: 'Remote', type: 'Full-time' },
  { id: '7', title: 'iOS Engineer', department: 'Product', team: 'Mobile', location: 'San Francisco, CA', type: 'Full-time' },

  // Product (Design)
  { id: '8', title: 'Product Designer', department: 'Product', team: 'Design', location: 'San Francisco, CA', type: 'Full-time' },
  { id: '9', title: '3D Artist / Technical Artist', department: 'Product', team: 'Creative', location: 'Remote', type: 'Full-time' },

  // Product
  { id: '10', title: 'Product Manager, Growth', department: 'Product', team: 'Growth', location: 'San Francisco, CA', type: 'Full-time' },
];

export const BENEFITS: Benefit[] = [
  { 
    id: '1', 
    title: 'Health & Wellness', 
    highlight: 'We’ve got you covered.',
    description: 'With comprehensive medical, dental, and vision plans for you and your family, we ensure the basics are taken care of - so you have the peace of mind to focus on bringing your imagination to life.', 
    iconName: 'Heart' 
  },
  { 
    id: '2', 
    title: 'High Trust, High Autonomy', 
    highlight: 'Work on your terms.',
    description: 'We offer unlimited PTO because we trust you to manage your own time and energy. We encourage you to take the space you need to recharge, ensuring you can always bring your best self to the work.', 
    iconName: 'Sun' 
  },
  { 
    id: '3', 
    title: 'Top-tier Equipment', 
    highlight: 'Tools that feel like magic.',
    description: 'From the latest Apple Silicon to high-fidelity audio and premium peripherals, we set you up with a workspace that is seamless and powerful. We want to remove every barrier between your idea and the screen.', 
    iconName: 'Monitor' 
  },
  { 
    id: '4', 
    title: 'Continuous Evolution', 
    highlight: 'Keep your curiosity alive.',
    description: 'We offer an annual stipend for conferences, books, and courses. We love seeing our team grow, and we are here to invest in whatever keeps your mind sharp, your skills fresh, and your perspective inspired.', 
    iconName: 'Book' 
  },
];

// Duplicated for density in the interactive carousel
export const CAROUSEL_IMAGES = [
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/1000044179.jpg',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/20251104_124936.jpg',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/IMG_0609.jpg',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/IMG_0771.jpg',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/IMG_4315.jpg',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/IMG_6716.jpg',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/IMG_6724.jpg',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/IMG_8645%20(1).jpg',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/Screenshot%202025-12-16%20at%2012.20.16%E2%80%AFAM.png',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/Screenshot%202025-12-16%20at%2012.20.48%E2%80%AFAM.png',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/image%20(13).png',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/mmexport1762188646384.jpg',
  // Duplicates
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/1000044179.jpg',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/20251104_124936.jpg',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/IMG_0609.jpg',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/IMG_0771.jpg',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/IMG_4315.jpg',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/IMG_6716.jpg',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/IMG_6724.jpg',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/IMG_8645%20(1).jpg',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/Screenshot%202025-12-16%20at%2012.20.16%E2%80%AFAM.png',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/Screenshot%202025-12-16%20at%2012.20.48%E2%80%AFAM.png',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/image%20(13).png',
  'https://storage.googleapis.com/luma-careers-assets/images_dreamlabs/mmexport1762188646384.jpg'
];

// Luma AI generation video files.
export const MISSION_VIDEOS = [
  'https://storage.googleapis.com/luma-careers-assets/DRAGONRIDE_COMPARISON.mp4',
  'https://storage.googleapis.com/luma-careers-assets/Volcano%20Flythrough%20(3).mp4',
  'https://storage.googleapis.com/luma-careers-assets/Cinematic%20Closeup%20(1).mp4',
  'https://storage.googleapis.com/luma-careers-assets/new_videos_for_careers/2025-12-16T08-01-10_camera__top_down.mp4',
  'https://storage.googleapis.com/luma-careers-assets/new_videos_for_careers/2025-12-16T08-03-13_low_angle__fast.mp4',
  'https://storage.googleapis.com/luma-careers-assets/new_videos_for_careers/2025-12-16T08-03-36_wide_epic_landscape.mp4',
  'https://storage.googleapis.com/luma-careers-assets/new_videos_for_careers/2025-12-16T08-05-46_ultra_wide_imax.mp4',
  'https://storage.googleapis.com/luma-careers-assets/new_videos_for_careers/2025-12-16T08-29-53_generate_a_video.mp4',
  // New videos
  'https://storage.googleapis.com/luma-careers-assets/new_videos_for_careers/upscale%20(7).mp4',
  'https://storage.googleapis.com/luma-careers-assets/new_videos_for_careers/upscale%20(8).mp4',
  'https://storage.googleapis.com/luma-careers-assets/new_videos_for_careers/2025-12-16T08-29-52_slow__majestic.mp4'
];