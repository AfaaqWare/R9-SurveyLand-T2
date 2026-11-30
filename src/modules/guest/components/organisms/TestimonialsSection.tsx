import { testimonialsData } from "../../utils/data";
import TestimonialCard from "../atoms/TestimonialCard";

export default function TestimonialSection() {
	return <div className="flex items-center gap-5">

		{
			testimonialsData.map((t) => {
				return <TestimonialCard
					key={t.id}
					id={t.id}
					image={t.image}
					title={t.title}
					text={t.text}
					stars={t.stars}
				/>
			})
		}
	</div>
}
