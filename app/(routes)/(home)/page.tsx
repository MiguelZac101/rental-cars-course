import Navbar from "@/components/Shared/Navbar/Navbar"
import { Button } from "@/components/ui/button"
import FirstBlock from "./components/FirstBlock/FirstBlock"
import SliderBrands from "./components/SliderBrands/SliderBrands"

export default function Home() {
	return (
		<div>
			<Navbar/>
			<FirstBlock/>
			<SliderBrands/>
		</div>
	)
}
