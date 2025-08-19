import React from "react";
import { Images } from "../assets/image";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import {
  useImageAnimations,
  usePageAnimations,
} from "../components/hooks/usePageAnimations";
import { FiCheckCircle } from "react-icons/fi";

const About = () => {
  const { pageVariants } = usePageAnimations();
  const { bannerVariants } = useImageAnimations();

  const serviceItems = [
    {
      id: 1,
      icon: Images.serviceOne,
      title: "Lighting Design",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum, voluptate. Quae, quidem",
    },
    {
      id: 2,
      icon: Images.serviceTwo,
      title: "Interior Design",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum, voluptate. Quae, quidem",
    },
    {
      id: 3,
      icon: Images.serviceThree,
      title: "Outdoor Design",
      description:
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum, voluptate. Quae, quidem",
    },
  ];

  const otherService = [
    { id: 1, service: "Flexible Time" },
    { id: 2, service: "Perfect Work" },
    { id: 3, service: "Client Priority" },
    { id: 4, service: "Trend Home Design" },
    { id: 5, service: "Home Design Planning" },
    { id: 6, service: "Prebuild Home" },
  ];

  return (
    <motion.section
      className="pt-20 lg:pt-40 bg-white dark:bg-[#1A1A1A] dark:text-white"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Banner Image */}
      <motion.img
        src={Images.contactBanner}
        alt="contact-banner"
        className="w-full h-auto object-cover"
        variants={bannerVariants}
        initial="initial"
        animate="animate"
      />

      <div className="container mx-auto px-4">
        {/* About Me Section */}
        <div className="grid md:grid-cols-2 gap-10 items-center py-20">
          <div>
            <h2 className="text-4xl lg:text-5xl font-bankgothic font-bold mb-6">
              I’M Neha Vala,<br /> Interior Designer.
            </h2>
            <p className="font-urbanist text-lg leading-relaxed text-[#111827] mb-8 dark:text-white">
              Lorem ipsum dolor sit amet consectetur. Ut feugiat varius vel lacus est. Imperdiet sapien interdum aliquet iaculis et dictumst vitae velit est. Adipiscing volutpat diam bibendum id at morbi quisque rutrum. Eu risus posuere ullamcorper interdum vel enim. Neque sed vitae semper lectus tellus sit quis consequat. Integer tempus nulla elit nec risus eget tempor.
            </p>
            <div className="flex flex-wrap gap-10 ">
              <div>
                <h3 className="text-3xl font-bankgothic font-bold text-[#79573D] mb-1">
                  <CountUp end={15} duration={3} /> Y
                </h3>
                <p className="font-urbanist text-base">Experience</p>
              </div>
              <div>
                <h3 className="text-3xl font-bankgothic font-bold text-[#79573D] mb-1">
                  <CountUp end={25} duration={3} />+
                </h3>
                <p className="font-urbanist text-base">Best Team</p>
              </div>
              <div>
                <h3 className="text-3xl font-bankgothic font-bold text-[#79573D] mb-1">
                  <CountUp end={500} duration={3} />+
                </h3>
                <p className="font-urbanist text-base">Total Clients</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <img
              src={Images.about}
              alt="Neha Vala"
              className="object-cover max-w-full rounded-md"
            />
          </div>
        </div>

        {/* Services Section */}
        <div className="mb-20">
          <h2 className="font-bankgothic text-3xl lg:text-5xl text-[#111827] font-bold mb-10 dark:text-white">
            Our Service
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceItems.map((item) => (
              <div key={item.id} className="flex items-start gap-4">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="w-12 h-12 object-contain"
                />
                <div className="text-[#111827]">
                  <h3 className="text-lg font-bankgothic font-bold dark:text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm font-urbanist mt-1 dark:text-white">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="grid lg:grid-cols-2 gap-10 items-start pb-20">
          <div>
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-auto object-cover rounded-md"
            >
              <source src={Images.serviceVideo} type="video/mp4" />
            </video>
          </div>
          <div>
            <h2 className="font-bankgothic text-3xl lg:text-5xl font-bold mb-4 text-[#111827] dark:text-white">
              Trust Us Now
            </h2>
            <h2 className="font-bankgothic text-2xl lg:text-4xl font-bold mb-6 text-[#111827] dark:text-white">
              WHY CHOOSE OUR HOME DESIGN INTERIOR SERVICES
            </h2>
            <p className="font-urbanist text-base lg:text-lg leading-relaxed text-[#111827] mb-6 dark:text-white">
              Lorem ipsum dolor sit amet consectetur. Ut feugiat varius vel lacus est. Imperdiet sapien interdum aliquet iaculis et dictumst vitae velit est. Adipiscing volutpat diam bibendum id at morbi quisque rutrum. Eu risus posuere ullamcorper interdum vel enim.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {otherService.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 text-[#111827] dark:text-white font-urbanist text-base"
                >
                  <FiCheckCircle className="w-5 h-5" />
                  <span>{item.service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;