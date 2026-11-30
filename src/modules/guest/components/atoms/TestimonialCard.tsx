import Image from "next/image";
import { CardProps } from "../../types/testomial-card";

export default function TestimonialCard({
	id,
	title,
	text,
	image,
	stars,
}: CardProps) {
	return <div key={id} className="flex flex-col p-2 border border-[#B9A666]">
		<div>
			<Image
				width={30}
				height={30}
				src={image}
				alt=""
			/>
			<div className="flex flex-col gap-3">
				<h3>{title}</h3>
				<div>
					{stars}
				</div>
			</div>
		</div>

		<div>
			{text}
		</div>
	</div>
}
