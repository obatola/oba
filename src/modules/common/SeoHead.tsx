import Head from "next/head";
import { PERSON_JSON_LD, SHARE_IMAGE, SITE_URL } from "@/constants/seo";

interface ISeoHeadProps {
	title: string;
	description: string;
	path: string;
	includePersonSchema?: boolean;
}

export const SeoHead = ({ title, description, path, includePersonSchema }: ISeoHeadProps) => {
	const url = `${SITE_URL}${path}`;

	return (
		<Head>
			<title>{title}</title>
			<meta name="description" content={description} />
			<meta name="viewport" content="width=device-width, initial-scale=1" />
			<link rel="canonical" href={url} />
			<link rel="manifest" href="/home.webmanifest" />
			<link rel="icon" href="/favicon.ico" />

			{/* Link previews (LinkedIn, Slack, iMessage, etc.) */}
			<meta property="og:type" content="profile" />
			<meta property="og:site_name" content="Oba Seward-Evans" />
			<meta property="og:title" content={title} />
			<meta property="og:description" content={description} />
			<meta property="og:url" content={url} />
			<meta property="og:image" content={SHARE_IMAGE} />
			<meta property="og:image:width" content="1200" />
			<meta property="og:image:height" content="630" />
			<meta property="og:image:alt" content="Oba Seward-Evans: I build thoughtful interfaces for complex products" />
			<meta property="profile:first_name" content="Obatola" />
			<meta property="profile:last_name" content="Seward-Evans" />
			<meta name="twitter:card" content="summary_large_image" />
			<meta name="twitter:title" content={title} />
			<meta name="twitter:description" content={description} />
			<meta name="twitter:image" content={SHARE_IMAGE} />

			{includePersonSchema && (
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
				/>
			)}
		</Head>
	);
};
