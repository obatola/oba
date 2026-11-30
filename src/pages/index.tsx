import { SeoHead } from "@/modules/common/SeoHead";
import { CommonPageWrapper } from "@/modules/common/CommonPageWrapper";
import { HomePage } from "@/modules/home/HomePage";
import { ThemeProvider } from "@/modules/common/ThemeManager";
import { Analytics } from "@vercel/analytics/react"

export default function Home() {
	return (
		<ThemeProvider>
			<Analytics />
			<SeoHead
				title="Obatola (Oba) Seward-Evans · Frontend Engineer"
				description="Obatola (Oba) Seward-Evans is a New York-based frontend engineer who builds thoughtful interfaces for complex products, with a strong product and design focus."
				path="/"
				includePersonSchema
			/>
			<main>
				<CommonPageWrapper>
					<HomePage />
				</CommonPageWrapper>
			</main>
		</ThemeProvider>
	);
}
