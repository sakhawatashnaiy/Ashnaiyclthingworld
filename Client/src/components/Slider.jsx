import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, FreeMode, Navigation, Pagination } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

export const Slide = SwiperSlide

export default function Slider({
	children,
	className,
	spaceBetween = 16,
	slidesPerView = 1,
	breakpoints,
	navigation = true,
	pagination = true,
	autoplay = false,
	speed,
	freeMode = false,
	loop = false,
}) {
	const modules = [Navigation, Pagination]
	if (autoplay) modules.push(Autoplay)
	if (freeMode) modules.push(FreeMode)

	return (
		<Swiper
			modules={modules}
			className={className}
			spaceBetween={spaceBetween}
			slidesPerView={slidesPerView}
			breakpoints={breakpoints}
			navigation={navigation}
			pagination={pagination ? { clickable: true } : false}
			autoplay={autoplay}
			speed={speed}
			freeMode={freeMode}
			freeModeMomentum={false}
			loop={loop}
		>
			{children}
		</Swiper>
	)
}
