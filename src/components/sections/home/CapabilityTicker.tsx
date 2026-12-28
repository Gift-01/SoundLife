/** @format */

import { clients } from '@/data/clients';

/** An even number, so the half-width loop stays seamless and the strip fills wide screens. */
const copies = [0, 1, 2, 3];

export function CapabilityTicker() {
	return (
		<section
			aria-labelledby="ticker-heading"
			className="section-y-sm"
		>
			<h2
				id="ticker-heading"
				className="text-center text-label text-muted-foreground"
			>
				Brands that trust us.
			</h2>
			<div className="mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
				<div className="marquee flex w-max ">
					{copies.map((copy) => (
						<ul
							key={copy}
							aria-hidden={copy > 0 ? true : undefined}
							className="flex shrink-0 items-center"
						>
							{clients.map((item) => (
								<li
									key={item}
									className="flex items-center font-heading text-base font-medium tracking-tight whitespace-nowrap text-foreground transition-colors duration-300 "
								>
									<span
										aria-hidden="true"
										className="size-1.5 shrink-0 rounded-full bg-primary/70"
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
