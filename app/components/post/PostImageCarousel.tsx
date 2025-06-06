import { useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'
import { Image } from '@heroui/react'

interface PostImageCarouselProps {
  images: string[]
  alt?: string
  className?: string
  onImageChange?: (index: number) => void
}

const PostImageCarousel = ({
  images,
  alt = 'Post content',
  className = '',
  onImageChange
}: PostImageCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const handlePrevious = () => {
    const newIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1
    setCurrentIndex(newIndex)
    onImageChange?.(newIndex)
  }

  const handleNext = () => {
    const newIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1
    setCurrentIndex(newIndex)
    onImageChange?.(newIndex)
  }

  const handleIndicatorClick = (index: number) => {
    setCurrentIndex(index)
    onImageChange?.(index)
  }

  if (!images.length) return null

  return (
    <div className={`relative rounded ${className}`}>
      <div className="relative w-full overflow-hidden rounded">
        <div className="flex items-center justify-center">
          <div className="relative w-full h-full">
            <Image
              src={images[currentIndex]}
              alt={alt}
              radius="none"
              height={468}
              width={468}
              className="object-cover"
            />
          </div>
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrevious}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-7 h-7 cursor-pointer flex items-center justify-center backdrop-blur-sm bg-white/20 rounded-full hover:bg-white/30 transition-colors z-10"
              aria-label="Previous image"
            >
              <ChevronLeftIcon className="w-5 h-5 text-white stroke-2" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 cursor-pointer flex items-center justify-center backdrop-blur-sm bg-white/20 rounded-full hover:bg-white/30 transition-colors z-10"
              aria-label="Next image"
            >
              <ChevronRightIcon className="w-5 h-5 text-white stroke-2" />
            </button>
          </>
        )}

        {images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1 z-10">
            {images.map((image) => (
              <button
                key={`carousel-indicator-${image}`}
                onClick={() => handleIndicatorClick(images.indexOf(image))}
                className={`w-1.5 h-1.5 rounded-full transition-opacity cursor-pointer ${
                  images.indexOf(image) === currentIndex
                    ? 'bg-white opacity-100'
                    : 'bg-white opacity-50'
                }`}
                aria-label={`Go to image ${images.indexOf(image) + 1}`}
                type="button"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default PostImageCarousel
