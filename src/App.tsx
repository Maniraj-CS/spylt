import gsap from "gsap"
import NavBar from "./components/NavBar"
import Hero from "./sections/Hero"
import { ScrollTrigger, ScrollSmoother } from "gsap/all"
import MessageSection from "./sections/MessageSection"
import FlavorSection from "./sections/FlavorSection"
import { useGSAP } from "@gsap/react"
import NutritionSection from "./sections/NutritionSection"
import BenifitSection from "./sections/BenifitSection"
import TestimonialSection from "./sections/TestimonialSection"
import FooterSection from "./sections/FooterSection"

gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

const App = () => {

  useGSAP(() => {
    ScrollSmoother.create({
      smooth: 3,
      effects: true
    })
  })
  return (
    <main>
      <NavBar></NavBar>
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <Hero></Hero>
          <MessageSection></MessageSection>
          <FlavorSection></FlavorSection>
          <NutritionSection></NutritionSection>
          <div className="">
            <BenifitSection />
            <TestimonialSection />
          </div>
          <FooterSection/>
        </div>
      </div>
    </main>
  )
}

export default App
