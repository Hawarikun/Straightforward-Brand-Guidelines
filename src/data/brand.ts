export interface NavItem {
	id: string;
	num: string;
	label: string;
}

export interface ExternalLinkItem {
	label: string;
	mobileLabel: string;
	href: string;
}

export interface ToneRow {
	title: string;
	body: string;
}

export interface SampleCopyItem {
	title: string;
	body: string;
}

export interface IncorrectUsageItem {
	src: string;
	alt: string;
	label: string;
}

export interface ColorSwatch {
	name: string;
	hexLabel: string;
	fillToken: string;
	ariaLabel: string;
	bordered?: boolean;
}

export interface GradientItem {
	src: string;
	alt: string;
	label: string;
}

export interface SizingSpec {
	id: number;
	text: string;
	sizeLabel: string;
	leadingLabel: string;
	trackingLabel: string;
	variantClass: string;
}

export interface ArtDirectionItem {
	src: string;
	alt: string;
	cropClass: string;
	title: string;
	body: string;
}

export const ASSETS = {
	logoNav: '/assets/brand/redo-logo-nav.svg',
	logoFooterDesktop: '/assets/brand/redo-logo-footer-desktop.svg',
	logoFooterMobile: '/assets/brand/redo-logo-footer-mobile.svg',
	incorrectIcon: '/assets/icons/incorrect-usage-icon.svg',
	hero: '/assets/images/hero.png',
	strategyIpad: '/assets/images/strategy-ipad.png',
	personalityBanner: '/assets/images/personality-banner.png',
	logoPrimaryLockup: '/assets/images/logo-primary-lockup.png',
	logoClearspace: '/assets/images/logo-clearspace.png',
	logoSecondaryLockups: '/assets/images/logo-secondary-lockups.png',
	logoPartnerships: '/assets/images/logo-partnerships.png',
	typographySpecimen: '/assets/images/typography-specimen.png',
} as const;

export const NAV_ITEMS: NavItem[] = [
	{ id: 'brand-strategy', num: '01', label: 'Brand Strategy' },
	{ id: 'personality', num: '02', label: 'Personality' },
	{ id: 'logo', num: '03', label: 'Logo' },
	{ id: 'color', num: '04', label: 'Color' },
	{ id: 'typography', num: '05', label: 'Typography' },
	{ id: 'art-direction', num: '06', label: 'Art Direction' },
];

export const EXTERNAL_LINKS: ExternalLinkItem[] = [
	{ label: 'Download Kit', mobileLabel: 'Download', href: 'https://www.figma.com/sites' },
	{ label: 'Contact Us', mobileLabel: 'Contact', href: 'https://www.figma.com/sites' },
];

export const INTRO_PARAGRAPHS: string[] = [
	'This guide defines the visual language, design style, and principles that shape a clear and consistent brand experience, no matter the team or area of expertise.',
	'At its core, Redo is about precision and clarity—just like our mission to correct financial errors and optimize balance sheets. This guide lays out the essential design standards that bring our brand to life, from our color system and typography to accessibility benchmarks and documentation.',
	"Whether you're designing for digital platforms or printed materials, these guidelines ensure every touchpoint reflects the trust and efficiency at the heart of Redo.",
];

export const STRATEGY_LEAD_PARAGRAPHS: string[] = [
	'In the world of finance, mistakes happen—miscalculations, overlooked expenses, inefficiencies that silently erode profitability. Businesses lose money not because they aren’t earning, but because errors go unchecked. ',
	'Redo restores confidence in financial numbers.',
];

export const STRATEGY_CLOSING_PARAGRAPHS: string[] = [
	'Born from the need for financial clarity, Redo was founded on a simple yet powerful mission: to correct financial errors and optimize balance sheets. We believe that precision is the key to profitability, and that businesses shouldn’t be held back by avoidable losses. With advanced technology and expert analysis, we uncover discrepancies, eliminate inefficiencies, and restore confidence in the numbers that drive success.',
	'At Redo, we don’t just fix mistakes—we empower businesses to move forward with accuracy and efficiency. Because when the numbers are right, the future looks even brighter.',
];

export const PERSONALITY_INTRO =
	'Redo’s voice brings our brand to life through the words we write and speak. The way we communicate with customers has the power to transform their financial well-being. Through clear and intentional language, we make financial corrections simple, accessible, and stress-free. Our direct, approachable, and transparent voice ensures that fixing mistakes feels effortless—so our customers can move forward with confidence.';

export const TONE_ROWS: ToneRow[] = [
	{
		title: 'Our Vision: why we exist',
		body: 'To create a future where every business maximizes their potential.',
	},
	{
		title: 'Our Mission: what we do',
		body: 'Correct financial errors and optimize balance sheets',
	},
	{
		title: 'Our Promise: how we help',
		body: 'Empower businesses to move forward with accuracy and efficiency',
	},
];

export const SAMPLE_COPY: SampleCopyItem[] = [
	{
		title: 'Your Finances, Fixed the Right Way',
		body: 'Precision matters when it comes to financial corrections. A small error can have a big impact on your savings, credit score, or future financial goals.',
	},
	{
		title: 'We Handle the Fix, You Focus on What Matters',
		body: 'Your time is valuable, and dealing with financial errors shouldn’t take up more of it than necessary. Whether it’s an unexpected overdraft fee or a billing mistake, we take care of the correction process for you.',
	},
	{
		title: 'Mistakes Don’t Have to Cost You—We’ve Got Your Back',
		body: 'An overlooked charge or a simple accounting mistake shouldn’t throw off your financial plans. We step in to identify and correct these issues before they become bigger problems. ',
	},
	{
		title: 'See an Error? We’ll Make It Right.',
		body: 'Not sure what that unexpected charge is? Worried about an incorrect withdrawal? Instead of worrying or assuming the worst, let us investigate and resolve the issue for you. ',
	},
];

export const LOGO_INTRO_PARAGRAPHS: string[] = [
	'The Redo logo is a sleek, modern arrow that curves backward, symbolizing the power to rewind, correct, and optimize financial decisions. The reversed motion represents our core mission—helping businesses go back, fix errors, and recover lost value.',
	'Designed with clean, sharp lines, the arrow conveys precision and efficiency, while its fluid motion suggests agility and adaptability in financial correction. The color palette reinforces trust and clarity—deep blues or greens for stability, complemented by bold accents to signify action and resolution.',
	'More than just a symbol, the Redo logo embodies our commitment to turning financial missteps into opportunities for growth—because tin business, every mistake deserves a second chance.',
];

export const INCORRECT_USAGE: IncorrectUsageItem[] = [
	{
		src: '/assets/images/logo-incorrect-1-resize.png',
		alt: 'Image of brand logo incorrectly sized',
		label: 'Do not resize the mark',
	},
	{
		src: '/assets/images/logo-incorrect-2-rotate.png',
		alt: 'Image of brand logo incorrectly rotated',
		label: 'Do not rotate the logo',
	},
	{
		src: '/assets/images/logo-incorrect-3-color.png',
		alt: 'Image of brand logo incorrectly colored',
		label: 'Do not change the color of the mark alone',
	},
	{
		src: '/assets/images/logo-incorrect-4-outline.png',
		alt: 'Image of brand logo incorrectly outlined',
		label: 'Do not outline the logo',
	},
	{
		src: '/assets/images/logo-incorrect-5-reverse.png',
		alt: 'Image of brand logo incorrectly ordered',
		label: 'Do not reverse the lockup',
	},
	{
		src: '/assets/images/logo-incorrect-6-gradient.png',
		alt: 'Image of brand logo incorrectly using gradients',
		label: 'Do not add gradients the logo',
	},
];

export const COLOR_INTRO_PARAGRAPHS: string[] = [
	'Redo’s color palette is designed to evoke trust, reliability, and financial clarity, ensuring that every touchpoint reflects our commitment to accuracy and efficiency.',
	'Together, these colors create a strong, dependable, and forward-thinking brand identity, ensuring that Redo is instantly recognized as the go-to solution for financial corrections and optimization.',
];

export const PRIMARY_SWATCHES: ColorSwatch[] = [
	{
		name: 'Orange ',
		hexLabel: 'Hex: #FA9819',
		fillToken: 'var(--color-swatch-orange)',
		ariaLabel: 'Orange color swatch',
	},
	{
		name: 'Blue Tint ',
		hexLabel: 'Hex: #B6C9CF',
		fillToken: 'var(--color-swatch-blue-tint)',
		ariaLabel: 'Blue tint color swatch',
	},
	{
		name: 'White ',
		hexLabel: 'Hex: #000000',
		fillToken: 'var(--color-swatch-white)',
		ariaLabel: 'White color swatch',
		bordered: true,
	},
	{
		name: 'Baby Blue',
		hexLabel: 'Hex: #C6EBF7',
		fillToken: 'var(--color-swatch-baby-blue)',
		ariaLabel: 'Baby blue color swatch',
	},
];

export const SECONDARY_SWATCHES_ROW1: ColorSwatch[] = [
	{
		name: 'Navy ',
		hexLabel: 'Hex: #1E3D59',
		fillToken: 'var(--color-swatch-navy)',
		ariaLabel: 'Navy color swatch',
	},
	{
		name: 'Caption ',
		hexLabel: 'Hex: #48749E',
		fillToken: 'var(--color-swatch-blue)',
		ariaLabel: 'Blue color swatch',
	},
	{
		name: 'Sky Blue ',
		hexLabel: 'Hex: #DEEEFE',
		fillToken: 'var(--color-swatch-sky-blue)',
		ariaLabel: 'Sky blue color swatch',
	},
	{
		name: 'Off-blue',
		hexLabel: 'Hex: #E8EBEF',
		fillToken: 'var(--color-swatch-off-blue)',
		ariaLabel: 'Off-blue color swatch',
	},
];

export const SECONDARY_SWATCHES_ROW2: ColorSwatch[] = [
	{
		name: 'Deep Orange ',
		hexLabel: 'Hex: #CD4900',
		fillToken: 'var(--color-swatch-deep-orange)',
		ariaLabel: 'Deep orange color swatch',
	},
	{
		name: 'Black ',
		hexLabel: 'Hex: #000000',
		fillToken: 'var(--color-swatch-black)',
		ariaLabel: 'Black color swatch',
	},
	{
		name: 'Dark Grey',
		hexLabel: 'Hex: #A3A3A3',
		fillToken: 'var(--color-swatch-dark-grey)',
		ariaLabel: 'Dark grey color swatch',
	},
	{
		name: 'Grey',
		hexLabel: 'Hex: #E5E5E5',
		fillToken: 'var(--color-swatch-grey)',
		ariaLabel: 'Grey color swatch',
	},
];

export const GRADIENTS: GradientItem[] = [
	{
		src: '/assets/images/gradient-1.png',
		alt: 'Orange gradient with shades of blue',
		label: 'Gradient 1',
	},
	{
		src: '/assets/images/gradient-2.png',
		alt: 'Blue gradient with shades of orange',
		label: 'Gradient 2',
	},
	{
		src: '/assets/images/gradient-3.png',
		alt: 'Gradient with shades of orange',
		label: 'Gradient 3',
	},
	{
		src: '/assets/images/gradient-4.png',
		alt: 'Gradient with shades of blue',
		label: 'Gradient 4',
	},
];

export const SIZING_INTRO =
	'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ';

export const SIZING_SPECS: SizingSpec[] = [
	{
		id: 1,
		text: 'Clear Up Confusion, Gain Peace of Mind',
		sizeLabel: 'Type Sizes > 72pt/px',
		leadingLabel: '100% Leading',
		trackingLabel: '-2% Tracking',
		variantClass: 'sizing-sample-1',
	},
	{
		id: 2,
		text: 'Whether it’s a bank error, an unauthorized charge, or an overlooked refund, we ensure you don’t pay for something you shouldn’t have.',
		sizeLabel: 'Type Sizes 55–72pt/px',
		leadingLabel: '110% Leading',
		trackingLabel: '-2% Tracking',
		variantClass: 'sizing-sample-2',
	},
	{
		id: 3,
		text: 'Our team works diligently to recover lost funds, correct inaccuracies, and keep your financial records accurate—so you can feel confident about every dollar in your account.',
		sizeLabel: 'Type Sizes 24–55pt/px',
		leadingLabel: '120% Leading',
		trackingLabel: '-1% Tracking',
		variantClass: 'sizing-sample-3',
	},
	{
		id: 4,
		text: 'Financial errors shouldn’t slow you down or cause unnecessary stress. Whether it’s an incorrect charge, a duplicate transaction, or a miscalculated fee, we step in to make things right. Our process is simple, straightforward, and designed to get your money back where it belongs—quickly and without hassle.',
		sizeLabel: 'Type Sizes 0–24pt/px',
		leadingLabel: '130% Leading',
		trackingLabel: '0% Tracking',
		variantClass: 'sizing-sample-4',
	},
];

export const ART_DIRECTION_INTRO =
	'Redo’s photography style reinforces our brand’s core values—trust, clarity, and financial empowerment—by showcasing visuals that reflect professionalism, accuracy, and control.';

export const ART_DIRECTION_ITEMS: ArtDirectionItem[] = [
	{
		src: '/assets/images/art-1-clean-casual.png',
		alt: 'Person sitting on floor working on laptop',
		cropClass: 'art-crop-1',
		title: 'Clean & Casual',
		body: 'Photography should feature modern, well-lit workspaces with a clean and organized feel. The focus should be on clarit, avoiding clutter or overly dramatic compositions.',
	},
	{
		src: '/assets/images/art-2-tech.png',
		alt: 'Person sitting by window working on tablet',
		cropClass: 'art-crop-2',
		title: 'Subtle Technology Integration',
		body: 'Photography should include elements of financial technology—computer screens displaying dashboards, tablets with data analytics, or hands interacting with financial tools—to highlight Redo’s tech-driven approach to error correction.',
	},
	{
		src: '/assets/images/art-3-storytelling.png',
		alt: 'Person sitting on couch working on laptop',
		cropClass: 'art-crop-3',
		title: 'Financial Storytelling ',
		body: 'Images should capture real-world financial scenarios—professionals analyzing reports, business owners reviewing balance sheets, and teams discussing financial strategies. This reinforces Redo’s role in helping businesses take control of their finances.',
	},
	{
		src: '/assets/images/art-4-confidence.png',
		alt: 'Person at standing desk working on laptop',
		cropClass: 'art-crop-4',
		title: 'People with Confidence & Focus',
		body: 'Images should capture real-world financial scenarios—professionals analyzing reports, business owners reviewing balance sheets, and teams discussing financial strategies. This reinforces Redo’s role in helping businesses take control of their finances.',
	},
];
