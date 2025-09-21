import TestimonialCard from '@/app/components/TestimonialCard'

const TestimonialCardData = [{
  imageUrl: 'profile-thumbnail.png',
  testimonial: 'I\'ve been searching for high-quality abstract images for my design projects, and I\'m thrilled to have found this platform. The variety and depth of creativity are astounding!',
  userHandle: '@sarahdole',
  userName: 'Sarah Dole'
}]


export default function Home() {
  return (
    <div>
      {TestimonialCardData.map((testimonial, index) => (
        <TestimonialCard
          key={index}
          imageUrl={testimonial.imageUrl}
          testimonal={testimonial.testimonial}
          userHandle={testimonial.userHandle}
          userName={testimonial.userName}
          />
      ))
      }
    </div>
     );
}
