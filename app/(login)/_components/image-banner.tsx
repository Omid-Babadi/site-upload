import Image from 'next/image'

export default function MountainImage() {
  return (
    <Image
      src="/ChatGPT Image Dec 12, 2025, 02_04_30 PM.png" // Replace with your image path
      alt="Mountain landscape"
      fill
      className="object-cover"
      priority
      sizes="100vw"
    />
  )
}