import { useGSAP } from "@gsap/react"
import ClipPathTitle from "../components/ClipPathTitle"
import gsap from "gsap"
import VideoPin from "../components/VideoPin"


const BenifitSection = () => {

	useGSAP(() => {
		 const revealTl = gsap.timeline({
				delay:1,
				scrollTrigger:{
					trigger:".benefit-section",
					start:"top 60%",
					end:"top top",
					scrub:1.5
				}
			})

			revealTl.to(".benefit-section .first-title",{
    opacity:1,
				duration:1,
				clipPath:"polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
				ease:"power1.inOut"
			})
			.to(".benefit-section .second-title",{
    opacity:1,
				duration:1,
				clipPath:"polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
				ease:"power1.inOut"
			})
			.to(".benefit-section .third-title",{
    opacity:1,
				duration:1,
				clipPath:"polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
				ease:"power1.inOut"
			})
			.to(".benefit-section .fourth-title",{
    opacity:1,
				duration:1,
				clipPath:"polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
				ease:"power1.inOut"
			})

	})
	return (
		<section className="benefit-section">
			<div className="container mx-auto pt-20 ">
				<div className="col-center">
					{/* first content */}
					<p>Unlock the Advantages: <br /> Explore the Key Benefits of Choosing SPYLT</p>

					{/* middle content */}
					<div className="mt-20 col-center">
						<ClipPathTitle
							title="Shelf stable"
							bg="#c88e64"
							color="#faeade"
							ClassName="first-title"
							borderColor="#222123"
						/>
						<ClipPathTitle
							title={"Protein + Caffeine"}
							color={"#222123"}
							bg={"#faeade"}
							ClassName={"second-title"}
							borderColor={"#222123"}
						/>
						<ClipPathTitle
							title={"Infinitely recyclable"}
							color={"#faeade"}
							bg={"#7F3B2D"}
							ClassName={"third-title"}
							borderColor={"#222123"}
						/>
						<ClipPathTitle
							title={"Lactose free"}
							color={"#2E2D2F"}
							bg={"#FED775"}
							ClassName={"fourth-title"}
							borderColor={"#222123"}
						/>


					</div>
     
					<div className="md:mt-0 mt-10">
						<p>And much more ...</p>
					</div>

				</div>
			</div>

			{/* video pining animation */}
			<div className="relative overlay-box">
      <VideoPin></VideoPin>
			</div>
		</section>
	)
}

export default BenifitSection
