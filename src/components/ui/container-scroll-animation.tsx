"use client";
import React, { useRef } from "react";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";

export const ContainerScroll = ({
  titleComponent,
  children,
}: {
  titleComponent: string | React.ReactNode;
  children: React.ReactNode;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"],
  });
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const rotate = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], isMobile ? [0.92, 1] : [1.04, 1]);
  const translate = useTransform(scrollYProgress, [0, 1], [24, 0]);

  return (
    <div
      className="relative flex items-center justify-center py-12 md:py-20 px-4 sm:px-6"
      ref={containerRef}
    >
      <div className="w-full max-w-5xl relative" style={{ perspective: "1100px" }}>
        <Header translate={translate} titleComponent={titleComponent} />
        <Card rotate={rotate} scale={scale}>
          {children}
        </Card>
      </div>
    </div>
  );
};

const Header = ({
  translate,
  titleComponent,
}: {
  translate: MotionValue<number>;
  titleComponent: React.ReactNode;
}) => (
  <motion.div style={{ translateY: translate }} className="max-w-3xl mx-auto text-center mb-8 md:mb-12">
    {titleComponent}
  </motion.div>
);

const Card = ({
  rotate,
  scale,
  children,
}: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  children: React.ReactNode;
}) => (
  <motion.div
    style={{
      rotateX: rotate,
      scale,
      boxShadow:
        "0 24px 60px -15px rgba(30, 18, 24, 0.35), 0 0 0 1px rgba(215, 182, 124, 0.42)",
    }}
    className="max-w-4xl mx-auto w-full rounded-[28px] bg-[#1E1218] p-2.5 sm:p-4"
  >
    <div className="w-full overflow-hidden rounded-[20px] bg-[#26161F]">
      {children}
    </div>
  </motion.div>
);
