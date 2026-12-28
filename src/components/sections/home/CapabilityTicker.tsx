/** @format */

import { services } from '@/data/services';

const capabilities = [...new Set(services.flatMap(({ capabilities }) => capabilities))];

export function CapabilityTicker() {
	return (
		<section
			aria-labelledby="ticker-heading"
			className="border-b bg-background section-y-sm"
		>
			<h2
				id="ticker-heading"
				className="text-center text-label text-muted-foreground"
			>
				Brands that trust us.
			</h2>
			<div className="mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
				<div className="marquee flex w-max ">
					{[0, 1].map((copy) => (
						<ul
							key={copy}
							aria-hidden={copy === 1 ? true : undefined}
							className="flex shrink-0 items-center"
						>
							{capabilities.map((item) => (
								<li
									key={item}
									className="flex items-center font-heading text-base font-medium tracking-tight whitespace-nowrap text-foreground transition-colors duration-300 "
								>
									<span
										aria-hidden="true"
										className="size-1.5 shrink-0 rounded-full bg-copper/70"
									/>
									<span className="ml-2.5 mr-10">{item}</span>
								</li>
							))}
						</ul>
					))}
				</div>
			</div>
		</section>
	);
}
