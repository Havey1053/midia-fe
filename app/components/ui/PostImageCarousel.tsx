import React, { useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

interface PostImageCarouselProps {
	images: string[]
	alt?: string
	className?: string
	onImageChange?: (index: number) => void
}

const PostImageCarousel: React.FC<PostImageCarouselProps> = ({
	images,
	alt = 'Post content',
	className = '',
	onImageChange
}) => {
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
		<div
			className={`relative bg-white border border-[#efefef] rounded ${className}`}
		>
			<div className="relative w-full h-[468px] overflow-hidden rounded">
				<div className="relative w-full h-full flex items-center justify-center bg-[#efefef]">
					<div className="absolute inset-0 bg-[#efefef]" />
					<div className="relative w-full h-full">
						<img
							src={images[currentIndex]}
							alt={alt}
							className="w-full h-full object-cover"
						/>
					</div>
				</div>

				{images.length > 1 && (
					<>
						<button
							type="button"
							onClick={handlePrevious}
							className="absolute left-3 top-1/2 -translate-y-1/2 w-[27px] h-[27px] flex items-center justify-center backdrop-blur-sm bg-white/20 rounded-full hover:bg-white/30 transition-colors z-10"
							aria-label="Previous image"
						>
							<ChevronLeftIcon className="w-5 h-5 text-white stroke-2" />
						</button>

						<button
							type="button"
							onClick={handleNext}
							className="absolute right-3 top-1/2 -translate-y-1/2 w-[27px] h-[27px] flex items-center justify-center backdrop-blur-sm bg-white/20 rounded-full hover:bg-white/30 transition-colors z-10"
							aria-label="Next image"
						>
							<ChevronRightIcon className="w-5 h-5 text-white stroke-2" />
						</button>
					</>
				)}

				{images.length > 1 && (
					<div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1">
						{images.map((image) => (
							<button
								type="button"
								key={`carousel-indicator-${image}`}
								onClick={() => handleIndicatorClick(images.indexOf(image))}
								className={`w-1.5 h-1.5 rounded-full transition-opacity ${
									images.indexOf(image) === currentIndex
										? 'bg-white opacity-100'
										: 'bg-white opacity-50'
								}`}
								aria-label={`Go to image ${images.indexOf(image) + 1}`}
							/>
						))}
					</div>
				)}
			</div>
		</div>
	)
}

export default PostImageCarousel
