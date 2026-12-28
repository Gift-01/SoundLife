/** @format */

import Image from 'next/image';
import { ButtonLink } from '@/components/layout/ButtonLink';
import { Container } from '@/components/layout/Container';
import { siteImages } from '@/data/site';
import { homeImage } from '@/lib/home-images';


export function Hero() {
	const photo = siteImages.hero ?? homeImage('hero');

	return (
		<section
			aria-labelledby="hero-heading"
			className="surface-charcoal relative isolate flex min-h-[max(100svh,48rem)] items-end overflow-hidden lg:min-h-[max(100svh,40rem)] lg:items-center"
		>
			<div
				aria-hidden="true"
				className="absolute inset-0 -z-10"
			>
				{photo ?
					<>
						<div className="absolute inset-x-0 top-0 h-[68%] overflow-hidden lg:h-full">
							<Image
								src={photo.src}
								alt=""
								fill
								preload
								loading="eager"
								sizes="100vw"
								className="hero-settle object-cover object-[20%_center] md:object-[4%_center] lg:object-center"
							/>
						</div>
						{/* Behind the navbar, then behind the text: from below on phones, from the right on desktops. */}
						<div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-charcoal/75 to-transparent" />
						<div className="absolute inset-0 bg-gradient-to-t from-charcoal from-33% via-charcoal/75 via-52% to-transparent to-72% lg:hidden" />
						<div className="absolute inset-0 bg-gradient-to-r from-charcoal/10 from-28% via-charcoal/75 via-50% to-charcoal/80 max-lg:hidden" />
					</>
				:	<>
						<div className="light-drift absolute -top-1/4 -left-1/4 size-[70vmax] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--brand)_10%,transparent),transparent)]" />
						<div className="light-drift absolute -right-1/4 -bottom-1/3 size-[60vmax] rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--off-white)_7%,transparent),transparent)] [animation-delay:-9s]" />
						<div className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--off-white)_4%,transparent)_1px,transparent_1px)] bg-[size:72px_100%] [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
					</>
				}
				<div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-charcoal/80 to-transparent" />
			</div>

			<Container className="pt-32 pb-12 md:pb-16 lg:grid lg:grid-cols-12 lg:pt-28 lg:pb-20">
				<div className="max-w-[36rem] lg:col-span-6 lg:col-start-7">
					<p className="hero-rise inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-charcoal/60 px-4 py-2 text-label text-silver backdrop-blur-sm text-xs [animation-delay:300ms]">
						<span
							aria-hidden="true"
							className="size-1.5 rounded-full bg-primary"
						/>
						Audio production<span className="max-sm:hidden"> &amp; sound engineering</span>
					</p>
					<h1
						id="hero-heading"
						className="hero-rise mt-6 text-hero text-balance [animation-delay:420ms] lg:text-[clamp(2.75rem,4.4vw,4rem)]"
					>
						Sound that moves.
						<br />
						Engineering that delivers.
					</h1>
					<p className="hero-rise mt-5 max-w-[32rem] text-base text-pretty text-silver [animation-delay:540ms] lg:mt-6">
						Mixing and mastering, live sound, live multitrack recording and audio system
						installation, for artists, churches, event organisers, production companies and
						organisations.
					</p>
					<div className="hero-rise mt-8 flex flex-col gap-3 [animation-delay:660ms] sm:flex-row lg:mt-10">
						<ButtonLink
							href="#start-project"
							variant="solid"
						>
							Start a project
						</ButtonLink>
						<ButtonLink
							href="#work"
							variant="outline"
						>
							Explore services &amp; samples
						</ButtonLink>
					</div>
				</div>
			</Container>
		</section>
	);
}
