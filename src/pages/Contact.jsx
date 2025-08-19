import React, { useState } from "react";
import { motion } from "framer-motion";
import { Images } from "../assets/image";
import { FiPhoneCall } from "react-icons/fi";
import { IoMailUnreadOutline } from "react-icons/io5";
import { GrMapLocation } from "react-icons/gr";
import InputField from "../components/ui/InputField";
import CustomButton from "../components/ui/CustomButton";
import { Link } from "react-router-dom";
import {
  usePageAnimations,
  useFormAnimations,
  useCardAnimations,
  useImageAnimations,
  useTextAnimations,
  useScrollAnimation,
} from "../components/hooks/usePageAnimations";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    city: "",
    projectType: "",
    phone: "",
    email: "",
  });

  const [errors, setErrors] = useState({});

  // Animation hooks
  const { pageVariants, fadeInUp, staggerContainer } = usePageAnimations();
  const { formContainer, formField, buttonHover } = useFormAnimations();
  const { cardVariants, iconVariants } = useCardAnimations();
  const { bannerVariants, decorativeImageVariants } = useImageAnimations();
  const { titleVariants } = useTextAnimations();
  const { ref: scrollRef, scrollVariants } = useScrollAnimation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.projectType)
      newErrors.projectType = "Project type is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    console.log("Form submitted:", formData);

    // Reset form
    setFormData({
      name: "",
      city: "",
      projectType: "",
      phone: "",
      email: "",
    });
    setErrors({});
  };

  return (
    <motion.section
      className="relative pt-20 lg:pt-40 dark:bg-[#1A1A1A] dark:text-white"
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <motion.img
        src={Images.contactBanner}
        alt="contact-banner"
        className="w-full h-full object-cover"
        variants={bannerVariants}
        initial="initial"
        animate="animate"
      />

      <motion.div
        className="container mx-auto px-4"
        variants={staggerContainer}
        initial="initial"
        animate="animate"
      >
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
          <motion.div
            className="w-full lg:w-1/4 flex justify-center lg:justify-start"
            variants={decorativeImageVariants}
            initial="initial"
            animate="animate"
          >
            <img
              src={Images.contactLights}
              alt="decorative-lights"
              className="object-cover max-lg:hidden"
            />
          </motion.div>

          <motion.div className="w-full mt-10 lg:w-2/4" variants={fadeInUp}>
            <motion.h2
              className="text-3xl md:text-4xl font-bankgothic font-medium text-center text-[#6b4c36] dark:text-white mb-8"
              variants={titleVariants}
            >
              CONTACT US
            </motion.h2>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
              variants={staggerContainer}
            >
              <motion.div
                className="flex flex-col items-center p-4 rounded-lg h-full custom-phone-card"
                variants={cardVariants}
              >
                <motion.div
                  className="icon-wrapper mb-4"
                  variants={iconVariants}
                >
                  <FiPhoneCall className="text-[#6b4c36]" size={26} />
                </motion.div>
                <div className="text-center font-urbanist">
                  <Link
                    to="tel:+910000000000"
                    className="text-[#6b4c36] dark:text-white font-urbanist font-medium hover:underline block"
                  >
                    +91 00000 00000
                  </Link>
                  <p className="text-[#6b4c36] dark:text-white text-base font-bold mt-1">
                    Lorem ipsum dolor sit amet,
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="flex flex-col items-center p-4 rounded-lg h-full custom-email-card"
                variants={cardVariants}
              >
                <motion.div className=" mb-4" variants={iconVariants}>
                  <IoMailUnreadOutline
                    className="text-[#6b4c36] border-2 rounded-full p-1"
                    size={50}
                  />
                </motion.div>
                <div className="text-center font-urbanist">
                  <a
                    href="mailto:testing@gmail.com"
                    className="text-[#6b4c36] dark:text-white mt-3 hover:underline block"
                  >
                    testing@gmail.com
                  </a>
                  <p className="text-[#6b4c36] dark:text-white text-base font-bold mt-1">
                    24-hour response
                  </p>
                </div>
              </motion.div>

              <motion.div
                className="flex flex-col items-center p-4 rounded-lg h-full custom-address-card"
                variants={cardVariants}
              >
                <motion.div
                  className="icon-wrapper-two mb-4"
                  variants={iconVariants}
                >
                  <GrMapLocation className="text-[#6b4c36]" size={26} />
                </motion.div>
                <div className="text-center font-urbanist">
                  <p className="text-[#6b4c36] dark:text-white">
                    Tirupati Aakruti Greenz, Ahmedabad, Gujarat 382481
                  </p>
                  <p className="text-[#6b4c36] dark:text-white text-base font-bold mt-1">
                    Lorem ipsum dolor sit
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div
            className="w-full lg:w-1/4 flex justify-center lg:justify-end"
            variants={decorativeImageVariants}
            initial="initial"
            animate="animate"
          >
            <img
              src={Images.contactLights}
              alt="decorative-lights"
              className="object-cover max-lg:hidden"
            />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        ref={scrollRef}
        className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-4 items-center py-10"
        variants={scrollVariants}
        initial="initial"
        animate="animate"
      >
        <motion.div
          className="text-center md:text-left space-y-4"
          variants={fadeInUp}
        >
          <motion.h2
            className="text-3xl md:text-6xl text-[#6b4c36] font-bankgothic font-bold"
            variants={titleVariants}
          >
            Get in Touch
          </motion.h2>
          <motion.p
            className="max-w-lg mx-auto text-xl md:mx-0 font-urbanist"
            variants={fadeInUp}
          >
            Let's build your dream space — residential or commercial. Fill out
            the form and we'll get back to you shortly.
          </motion.p>
          <motion.p
            className="max-w-md mx-auto md:mx-0 text-xl font-urbanist"
            variants={fadeInUp}
          >
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sit natus
            magnam reiciendis est nemo, eligendi, minus non expedita,
          </motion.p>
        </motion.div>

        <motion.form
          className="space-y-4"
          onSubmit={handleSubmit}
          variants={formContainer}
          initial="initial"
          animate="animate"
        >
          <motion.div variants={formField}>
            <InputField
              placeholder="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <FormError message={errors.name} />}
          </motion.div>

          <motion.div variants={formField}>
            <InputField
              placeholder="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
            />
            {errors.city && <FormError message={errors.city} />}
          </motion.div>

          <motion.div variants={formField}>
            <div>
              <label
                htmlFor="projectType"
                className="block mb-1 text-sm font-medium text-[#6b4c36]"
              ></label>
              <select
                id="projectType"
                name="projectType"
                value={formData.projectType}
                onChange={handleChange}
                className="w-full font-urbanist px-2 py-2 border-2 border-[#6b4c36] rounded-md focus:outline-none focus:ring-2 focus:ring-[#6b4c36]/50"
              >
                <option className="dark:text-black text-[#6b4c36]" value="">
                  Select
                </option>
                <option className="dark:text-black text-[#6b4c36]" value="residential">
                  Residential
                </option>
                <option className="dark:text-black text-[#6b4c36]" value="commercial">
                  Commercial
                </option>
              </select>
              {errors.projectType && <FormError message={errors.projectType} />}
            </div>
          </motion.div>

          <motion.div variants={formField}>
            <InputField
              placeholder="Phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
            />
            {errors.phone && <FormError message={errors.phone} />}
          </motion.div>

          <motion.div variants={formField}>
            <InputField
              placeholder="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <FormError message={errors.email} />}
          </motion.div>

          <motion.div variants={formField}>
            <motion.div {...buttonHover}>
              <CustomButton
                name="Submit"
                type="submit"
                className="rounded-md font-urbanist"
              />
            </motion.div>
          </motion.div>
        </motion.form>
      </motion.div>
    </motion.section>
  );
};

const FormError = ({ message }) => (
  <p className="text-sm font-urbanist text-red-500 mt-2">{message}</p>
);

export default Contact;
