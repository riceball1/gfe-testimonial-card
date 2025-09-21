import Image from "next/image";
import styles from '@/app/components/TestimonialCard.module.css'

interface TestimonialCardProps {
    imageUrl: string
    testimonal: string
    userHandle: string
    userName: string
}

export default function TestimonialCard({ imageUrl, testimonal, userHandle, userName} : TestimonialCardProps) {
    return (
      <div className={`${styles.card} text-md shadow-sm bg-white rounded-md p-[24px]`}>
        <div className={styles.profile}>
            <Image src={`/${imageUrl}`} 
            alt="testimonial profile image" 
            width={50} 
            height={50} 
            />
            <div>
                <h2 className="text-lg font-bold">{userName}</h2>
                <p className="text-sm">{userHandle}</p>
            </div>

        </div>
        <p>{testimonal}</p>
      </div>
       );
  }
  