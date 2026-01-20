"use client";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import clsx from "clsx";

export default function HomePage() {
  return (
    <>
      <section
        className={
          (clsx =
            "flex flex-col items-center justify-center gap-4 py-8 text-center")
        }
      >
        <h1>JM Fitness Studio</h1>
        <h2>Treinos personalizáveis para sua jornada</h2>
        <h3>
          Estrutura completa, acompanhamento profissional e uma comunidade que
          inspira você a alcançar seus objetivos.
        </h3>
      </section>
      <section>
        <Carousel
          plugins={[
            Autoplay({
              delay: 5000,
              stopOnInteraction: false,
              stopOnMouseEnter: true,
            }),
          ]}
        >
          <CarouselContent>
            <CarouselItem>
              <Image
                src="/images/banner-01.png"
                alt="Banner 1"
                width={800}
                height={400}
              />
            </CarouselItem>
            <CarouselItem>
              <Image
                src="/images/banner-02.png"
                alt="Banner 2"
                width={800}
                height={400}
              />
            </CarouselItem>
            <CarouselItem>
              <Image
                src="/images/banner-03.png"
                alt="Banner 3"
                width={800}
                height={400}
              />
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>
    </>
  );
}
