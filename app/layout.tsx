import { Outfit } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils";
import { Metadata } from "next/dist/lib/metadata/types/metadata-interface";
import NextTopLoader from "nextjs-toploader";

import { ClerkProvider, Show, SignUpButton, SignInButton, UserButton } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/sonner";

const outfit = Outfit({ subsets: ['latin'], variable: '--font-sans' })

// Add metadata
export const metadata: Metadata = {
	title: "Admin Dashboard",
	description: "Course rental cars.",
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
			className={cn(outfit.className)}
		>
			<body>
				<ClerkProvider>
					<ThemeProvider defaultTheme="light">						
						<NextTopLoader color="#3b82f6" />
						{children}
						<Toaster />
					</ThemeProvider>
				</ClerkProvider>
			</body>
		</html >
	)
}
