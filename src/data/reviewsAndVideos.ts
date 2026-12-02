export interface GoogleReviewItem {
  id: string;
  author: string;
  authorMeta: string;
  timeAgo: string;
  isNew?: boolean;
  rating: number;
  text: string;
  source: 'Google Review';
}

export interface TestimonialVideoItem {
  id: string;
  title: string;
  kind: 'video' | 'short';
  watchUrl: string;
  embedUrl: string;
  thumbnailUrl: string;
  fallbackThumbnailUrl: string;
  embeddable: boolean;
}

export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    id: 'chandra',
    author: 'Chandra',
    authorMeta: '2 reviews',
    timeAgo: 'a month ago',
    rating: 5,
    source: 'Google Review',
    text: 'I highly recommend Chaini Digital! They did a great job creating my company website for CR Trinity Roofing Group Pty Ltd. I am very happy with their service, professionalism, and support throughout the process. They understood my business needs and helped create a professional website for my company.\nThank you, Chaini Digital, for your excellent work and support. I really appreciate your service and would happily recommend you to anyone looking for a professional website for their business. Keep up the great work!',
  },
  {
    id: 'hitesh-sharma',
    author: 'Hitesh Sharma',
    authorMeta: 'Local Guide · 104 reviews · 57 photos',
    timeAgo: 'a month ago',
    rating: 5,
    source: 'Google Review',
    text: "Chine Digital has been very handy for my business. Not only they sorted my presence online but optimised my search on google that we could get contacts for solar by clients searching us . It first cost us a but of money , but it's worth the gamble . The team understood and made it worth the efforts . I was surprised little odd changes were included for the sake of delivery of the product originally talked on the phone and online zoom meetings ...\nMelbourne Solarynot",
  },
  {
    id: 'clint-mccarthy',
    author: 'Clint McCarthy',
    authorMeta: '7 reviews',
    timeAgo: '3 weeks ago',
    isNew: true,
    rating: 5,
    source: 'Google Review',
    text: 'I have been using Chine Digital for the last 6 years. Great company to deal with. Highly recommend them.',
  },
  {
    id: 'basam-ishaky',
    author: 'basam ishaky',
    authorMeta: '4 reviews',
    timeAgo: 'a year ago',
    rating: 5,
    source: 'Google Review',
    text: "We've been working with Neil and his team at Chine Digital for the past three years, and the results have been excellent. Their digital marketing strategies have consistently brought in new business and helped us grow. Chine Digital is reliable, professional, and truly understands how to deliver results. If you're looking for a trusted digital marketing partner to increase leads and boost online visibility, I highly recommend contacting Neil at Chine Digital. Their expertise in SEO, PPC, and online advertising makes them a valuable asset. We're very satisfied and look forward to continuing our partnership with Chine Digital.",
  },
  {
    id: 'william-brahne',
    author: 'William Brahne',
    authorMeta: 'Local Guide · 17 reviews · 18 photos',
    timeAgo: 'a year ago',
    rating: 5,
    source: 'Google Review',
    text: 'Absolutely premium service from start to finish. Visa didn’t just build us a website—they crafted a digital presence that reflects the full value of our brand. From the sleek, high-end design to the seamless functionality, every detail was executed to perfection. Communication was fast, clear, and professional throughout, and the final product exceeded all expectations. We’ve already noticed an uptick in engagement and credibility thanks to the new site. If you want a site that looks and feels expensive, Visa is worth every dollar.',
  },
  {
    id: 'fadi-boy',
    author: 'FaDi Boy',
    authorMeta: '1 review',
    timeAgo: 'Edited a month ago',
    rating: 5,
    source: 'Google Review',
    text: 'Great company great services. Neil is the best person to deal with. Been using their service for the last three years. Never had any trouble they bring shit load of Business. I’m pretty happy with them thank you.',
  },
  {
    id: 'giovannina-pace',
    author: 'Giovannina Pace',
    authorMeta: 'Local Guide · 14 reviews',
    timeAgo: 'a year ago',
    rating: 5,
    source: 'Google Review',
    text: 'Pace Painting has been working with Neil for 8 years he has done a great job in promoting our company on the net we are very happy with his services',
  },
];

function makeVideoItem(
  id: string,
  title: string,
  kind: 'video' | 'short',
  watchUrl: string,
  embeddable = true
): TestimonialVideoItem {
  return {
    id,
    title,
    kind,
    watchUrl,
    embedUrl: `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`,
    thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    fallbackThumbnailUrl: `https://i.ytimg.com/vi/${id}/mqdefault.jpg`,
    embeddable,
  };
}

export const TESTIMONIAL_VIDEOS: TestimonialVideoItem[] = [
  makeVideoItem(
    'hO23jdiDdZg',
    'Chine Digital - Customer Review from Melbourne',
    'video',
    'https://www.youtube.com/watch?v=hO23jdiDdZg'
  ),
  makeVideoItem(
    'jI7U6wQRCYc',
    'Chine Digital Review',
    'video',
    'https://www.youtube.com/watch?v=jI7U6wQRCYc&pp=0gcJCUcIAYcqIYzv'
  ),
  makeVideoItem(
    'MgtJ-Rcije4',
    'Chine Digital Customer Review',
    'video',
    'https://www.youtube.com/watch?v=MgtJ-Rcije4'
  ),
  makeVideoItem(
    'pNonBdZpF5g',
    'Chine Digital Client Story',
    'video',
    'https://www.youtube.com/watch?v=pNonBdZpF5g'
  ),
  makeVideoItem(
    'gb2zerjQLJ8',
    'Client Feedback from Brisbane—Real Results, Real Satisfaction',
    'short',
    'https://www.youtube.com/shorts/gb2zerjQLJ8'
  ),
  makeVideoItem(
    'hlLjRksDkbM',
    'Gold Coast Client Feedback | Web Design & SEO Experts',
    'short',
    'https://www.youtube.com/shorts/hlLjRksDkbM'
  ),
  makeVideoItem(
    'ZQ6CXe6Kpp4',
    'Real Client Feedback | Digital Growth with Chine Digital',
    'short',
    'https://www.youtube.com/shorts/ZQ6CXe6Kpp4'
  ),
  makeVideoItem(
    '8yk9_k6HBJk',
    'Client Review – Website Design Company in Gold Coast | Chine Digital',
    'short',
    'https://www.youtube.com/shorts/8yk9_k6HBJk'
  ),
  makeVideoItem(
    '5Zfg1QSg_8c',
    'Chine Digital Customer Feedback',
    'short',
    'https://www.youtube.com/shorts/5Zfg1QSg_8c'
  ),
  makeVideoItem(
    '5fkpU0pb-Is',
    'Chine Digital - Customer Review From Melbourne',
    'short',
    'https://www.youtube.com/shorts/5fkpU0pb-Is'
  ),
  makeVideoItem(
    'u92rbtGpHQk',
    'Chine Digital Client Testimonial Short',
    'short',
    'https://www.youtube.com/shorts/u92rbtGpHQk'
  ),
  makeVideoItem(
    'TksX6inrSyk',
    'CHINE DIGITAL Client Highlight',
    'short',
    'https://www.youtube.com/shorts/TksX6inrSyk'
  ),
  makeVideoItem(
    'GEbIdH7JOFw',
    'CHINE DIGITAL Client Short on YouTube',
    'short',
    'https://www.youtube.com/shorts/GEbIdH7JOFw',
    false
  ),
  makeVideoItem(
    'mS8-W_P1yl8',
    'CHINE DIGITAL Client Feedback Short',
    'short',
    'https://www.youtube.com/shorts/mS8-W_P1yl8'
  ),
  makeVideoItem(
    'HjZniSRP5e8',
    'CHINE DIGITAL Client Experience Short',
    'short',
    'https://www.youtube.com/shorts/HjZniSRP5e8'
  ),
  makeVideoItem(
    'Ks-SoItu_Ns',
    'CHINE DIGITAL Partner Review Short',
    'short',
    'https://www.youtube.com/shorts/Ks-SoItu_Ns'
  ),
  makeVideoItem(
    '4WpY8IMbq8U',
    'CHINE DIGITAL Verified Client Short',
    'short',
    'https://www.youtube.com/shorts/4WpY8IMbq8U'
  ),
];

