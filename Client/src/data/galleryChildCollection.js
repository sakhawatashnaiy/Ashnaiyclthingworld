
import boysoutfit1 from '../assets/images/boysoutfit1.jpg'
import boysoutfit2 from '../assets/images/boysoutfit2.jpg'
import boysoutfit3 from '../assets/images/boysoutfit3.jpg'
import boysoutfit4 from '../assets/images/boysoutfit4.jpg'
import boysoutfit5 from '../assets/images/boysoutfit5.jpg'
import boysoutfit6 from '../assets/images/boysoutfit6.jpg'
import boysoutfit7 from '../assets/images/boysoutfit7.jpg'
import boysoutfit8 from '../assets/images/boysoutfit8.jpg'

import girlsoutfit1 from '../assets/images/girlsoutfit1.jpg'
import girlsoutfit2 from '../assets/images/girlsoutfit2.jpg'
import girlsoutfit3 from '../assets/images/girlsoutfit3.jpg'
import girlsoutfit4 from '../assets/images/girlsoutfit4.jpg'
import girlsoutfit5 from '../assets/images/girlsoutfit5.jpg'
import girlsoutfit6 from '../assets/images/girlsoutfit6.jpg'

const _makeUnsplashImages = ({ prefix, count, label, query }) =>
	Array.from({ length: count }, (_, i) => {
		const index = i + 1
		return {
			id: `${prefix}-${index}`,
			// More relevant than generic placeholders: focuses on kids clothing/fashion.
			// Note: Unsplash "random" endpoints can still vary occasionally; for fully controlled images,
			// swap these URLs to local files under /public and keep the same data shape.
			src: `https://source.unsplash.com/random/900x1200?${query}&sig=${index}`,
			alt: `${label} outfit ${index}`,
		}
	})

export const childBoysImages = [
	{ id: 'boy-1', src: boysoutfit1, alt: "Boys' outfit 1" },
	{ id: 'boy-2', src: boysoutfit2, alt: "Boys' outfit 2" },
	{ id: 'boy-3', src: boysoutfit3, alt: "Boys' outfit 3" },
	{ id: 'boy-4', src: boysoutfit4, alt: "Boys' outfit 4" },
	{ id: 'boy-5', src: boysoutfit5, alt: "Boys' outfit 5" },
	{ id: 'boy-6', src: boysoutfit6, alt: "Boys' outfit 6" },
	{ id: 'boy-7', src: boysoutfit7, alt: "Boys' outfit 7" },
	{ id: 'boy-8', src: boysoutfit8, alt: "Boys' outfit 8" },
]

export const childGirlsImages = [
	{ id: 'girl-1', src: girlsoutfit1, alt: "Girls' outfit 1" },
	{ id: 'girl-2', src: girlsoutfit2, alt: "Girls' outfit 2" },
	{ id: 'girl-3', src: girlsoutfit3, alt: "Girls' outfit 3" },
	{ id: 'girl-4', src: girlsoutfit4, alt: "Girls' outfit 4" },
	{ id: 'girl-5', src: girlsoutfit5, alt: "Girls' outfit 5" },
	{ id: 'girl-6', src: girlsoutfit6, alt: "Girls' outfit 6" },
]
