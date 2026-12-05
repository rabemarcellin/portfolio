"use client";

import { Project } from '@/src/lib/api/type';
import ProjectGridCard from './ProjectGridCard';
import { CarouselProvider, Slider, Slide, ButtonBack, ButtonNext } from 'pure-react-carousel';
import 'pure-react-carousel/dist/react-carousel.es.css';
import { FaArrowLeft } from "react-icons/fa6";
import { FaArrowRight } from "react-icons/fa6";

type Props = {
    projects: Project[];
}
const ProjectGridList = ({ projects }: Props) => {
    const projectPerSlide = 3;

    const CarouselSlides = () => {
        let slides = [];
        for(let i = 0; i < projects.length; i += projectPerSlide) {
            const slideProjects = projects.slice(i, i + projectPerSlide);
            slides.push(
                <Slide key={i} index={i}>
                    <div className="flex gap-6">
                        {slideProjects.map((project) => (
                            <ProjectGridCard key={project.id} project={project} />
                        ))}
                    </div>
                    </Slide>
                );
        }
        return slides;
    }

  return (
    <div className="relative">
        <CarouselProvider
      naturalSlideWidth={1}
      naturalSlideHeight={0.8}
      totalSlides={Math.ceil(projects.length / projectPerSlide)}
      // visibleSlides={3}
      // step={3}
      className="mr-auto w-full max-w-3xl aspect-video"
    >
      <Slider>
      <CarouselSlides />
      </Slider>
      <ButtonBack className="absolute top-1/2 left-0 transform -translate-y-1/2 -translate-x-1/2">
      <span className="w-10 h-10 bg-card rounded-full flex items-center justify-center shadow-md shadow-border cursor-pointer">
      <FaArrowLeft />
      </span>
      </ButtonBack>
      <ButtonNext className="absolute top-1/2 right-0 transform -translate-y-1/2 translate-x-1/2">
      <span className="w-10 h-10 bg-card rounded-full flex items-center justify-center shadow-md shadow-border cursor-pointer">
      <FaArrowRight />
      </span>
      </ButtonNext>
    </CarouselProvider>
    </div>
  )
}

export default ProjectGridList