/* eslint-disable no-unused-vars */
import {
  FaSearch,
  FaBook,
  FaUsers,
  FaQuestionCircle,
  FaChartLine,
  FaUniversity,
  FaGraduationCap,
  FaRegLightbulb,
  FaLaptopCode,
  FaMicroscope,
  FaWeixin,
  FaChalkboardTeacher,
  FaUserFriends,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Carousel } from 'primereact/carousel'

import "./PartnerLogoSlider.css"

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
};

const slideInFromLeft = {
  hidden: { x: -100, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.6 } },
};

const slideInFromRight = {
  hidden: { x: 100, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.6 } },
};

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const query = e.target[0].value.trim();
    if (query) {
      navigate(`/forum/?search=${query}`);
    }
    e.target.reset();
    // setIsSearchFocused(false);
  };

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const testimonials = [
    {
      quote: "Edunika helped me navigate the complex university admission process in Bangladesh. The community support was invaluable!",
      author: "Ayesha Rahman",
      role: "Dhaka University Student",
    },
    {
      quote: "Edunika helped me navigate the complex university admission process in Bangladesh. The community support was invaluable!",
      author: "Ayesha Rahman",
      role: "Dhaka University Student",
    },
    {
      quote: "As a professor, I find Edunika to be an excellent platform for engaging with students beyond the classroom.",
      author: "Dr. Mohammad Ali",
      role: "Professor, BUET",
    },
    {
      quote: "As a professor, I find Edunika to be an excellent platform for engaging with students beyond the classroom.",
      author: "Dr. Mohammad Ali",
      role: "Professor, BUET",
    },
    {
      quote: "Found my research collaborators through Edunika. The specialized forums are perfect for academic discussions.",
      author: "Tahmina Akter",
      role: "Research Scholar",
    },
    {
      quote: "Found my research collaborators through Edunika. The specialized forums are perfect for academic discussions.",
      author: "Tahmina Akter",
      role: "Research Scholar",
    },
  ];

  const jsonTestimonials = JSON.stringify(testimonials);

  const testimonialTemplate = (testimonial) => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.45 }}
        className="p-6 mx-2 text-white bg-blue-800 rounded-lg"
      >
        <div className="mb-4">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-yellow-300">
              ★
            </span>
          ))}
        </div>
        <p className="mb-6 text-lg italic">"{testimonial.quote}"</p>
        <div>
          <p className="font-bold">{testimonial.author}</p>
          <p className="text-blue-200">{testimonial.role}</p>
        </div>
      </motion.div>
    );
  };

  // partner logos
  const images = [
    "https://i.ibb.co.com/1YNxMT7p/01.jpg",
    "https://i.ibb.co.com/q3TnGmvq/02.jpg",
    "https://i.ibb.co.com/QjJYfx5c/03.jpg",
    "https://i.ibb.co.com/FLqynPT5/04.jpg",
    "https://i.ibb.co.com/DP8Vw3Gv/05.jpg",
    "https://i.ibb.co.com/8nd8bvC7/06.jpg",
    "https://i.ibb.co.com/fV1jcJSW/07.jpg",
    "https://i.ibb.co.com/5xFFkrb3/08.jpg",
    "https://i.ibb.co.com/HTGXzz73/09.jpg",
    "https://i.ibb.co.com/8DtgM3Gv/10.jpg",
    "https://i.ibb.co.com/GvmMgf9B/11.jpg",
    "https://i.ibb.co.com/S7td0Z5T/12.jpg",
    "https://i.ibb.co.com/qFF4SmCK/13.jpg",
    "https://i.ibb.co.com/rRbBjVwP/14.jpg",
    "https://i.ibb.co.com/1fsqRYMk/15.jpg",
    "https://i.ibb.co.com/DHrVhsf1/16.jpg",
    "https://i.ibb.co.com/vxxnr750/17.jpg",
    "https://i.ibb.co.com/KxXsfK1D/18.jpg",
    "https://i.ibb.co.com/b5yJ2sDp/19.jpg",
    "https://i.ibb.co.com/LDC05khs/20.jpg",
    "https://i.ibb.co.com/9m30YJkM/21.jpg",
    "https://i.ibb.co.com/qLtvjBhr/22.jpg",
    "https://i.ibb.co.com/zhPwvxV7/23.jpg",
    "https://i.ibb.co.com/1YNxMT7p/01.jpg",
    "https://i.ibb.co.com/q3TnGmvq/02.jpg",
    "https://i.ibb.co.com/QjJYfx5c/03.jpg",
    "https://i.ibb.co.com/FLqynPT5/04.jpg",
    "https://i.ibb.co.com/DP8Vw3Gv/05.jpg",
    "https://i.ibb.co.com/8nd8bvC7/06.jpg",
    "https://i.ibb.co.com/fV1jcJSW/07.jpg",
    "https://i.ibb.co.com/5xFFkrb3/08.jpg",
    "https://i.ibb.co.com/HTGXzz73/09.jpg",
    "https://i.ibb.co.com/8DtgM3Gv/10.jpg",
    "https://i.ibb.co.com/GvmMgf9B/11.jpg",
    "https://i.ibb.co.com/S7td0Z5T/12.jpg",
    "https://i.ibb.co.com/qFF4SmCK/13.jpg",
    "https://i.ibb.co.com/rRbBjVwP/14.jpg",
    "https://i.ibb.co.com/1fsqRYMk/15.jpg",
    "https://i.ibb.co.com/DHrVhsf1/16.jpg",
    "https://i.ibb.co.com/vxxnr750/17.jpg",
    "https://i.ibb.co.com/KxXsfK1D/18.jpg",
    "https://i.ibb.co.com/b5yJ2sDp/19.jpg",
    "https://i.ibb.co.com/LDC05khs/20.jpg",
    "https://i.ibb.co.com/9m30YJkM/21.jpg",
    "https://i.ibb.co.com/qLtvjBhr/22.jpg",
    "https://i.ibb.co.com/zhPwvxV7/23.jpg",
  ];

  const Slider = () => {
    return (
      <motion.section
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 100,
        }}
        transition={{
          duration: 2,
        }}
        className="flex justify-center items-center overflow-hidden  bg-gray-100 after:a">
        <div className="slide-track flex w-[3500px] animate-scroll hover:animate-[paused]">
          {images.map((src, index) => (
            <div key={index} className="slide w-[175px] h-24 flex-shrink-0">
              <img src={src} alt="" className="w-full h-full object-contain" />
            </div>
          ))}
        </div>
      </motion.section>
    );
  };

  return (
    <div>
      {/* Hero Section */}
      {/* ==== Hero Section One ==== */}
      <section className="w-full bg-white py-36">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-8 lg:px-16">
          
          {/* Left Side (Image) */}
          <div className="relative mb-12 md:mb-0">
              <motion.img
                variants={itemVariants}
                animate={{
                  y:[0,20,0,20,0],
                }}
                transition={{
                  duration:10,
                  repeat:Infinity,
                }}
                className="w-[420px] h-auto flex items-center justify-center overflow-hidden" src="../../public/photo_2025-09-28_19-00-42.jpg" alt="" />
            <div className="absolute bottom-16 left-0 bg-white shadow-lg rounded-xl p-4 w-64">
              <p className="text-sm text-gray-600 italic">
                "Math is easy since I joined this forum and discovered how fun studying can be."
              </p>
              <p className="text-xs text-gray-500 mt-2 font-medium">— Jason, Grade 8</p>
            </div>
          </div>

          {/* Right Side (Content) */}
          <div className="flex-1 md:pl-[200px]">
            <h1 variants={itemVariants} className="text-4xl lg:text-5xl font-extrabold mb-3">
              Welcome to <span className="text-blue-600">Edunika</span>
            </h1>
            <h2 className="text-2xl lg:text-3xl font-semibold text-gray-800 mb-5">
              Connect, Learn & Grow Together
            </h2>
            <p className="text-gray-600 text-lg mb-8 max-w-2xl leading-relaxed">
              Bangladesh's premier educational forum connecting students, teachers, 
              and researchers — share knowledge, get resources, and build your future.
            </p>

            {/* Search Bar */}
            <div className="flex items-center bg-white rounded-full overflow-hidden w-full max-w-lg mb-8 shadow-md border">
              <input
                type="text"
                placeholder="Find your subjects here..."
                className="flex-1 px-5 py-3 bg-transparent focus:outline-none text-gray-700"
              />
              <button className="bg-blue-600 text-white px-8 py-3 font-semibold hover:bg-blue-700 transition">
                Search
              </button>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <button className="bg-yellow-400 text-white px-6 py-3 rounded-full font-semibold shadow hover:bg-yellow-600 transition">
                Join the Community
              </button>
              <button className="bg-transparent border-2 border-yellow-400 text-yellow-400 px-6 py-3 rounded-full font-semibold hover:bg-yellow-400 hover:text-white transition">
                Explore Discussion
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------- */}

      {/* Stats Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="container mx-auto px-4 lg:px-20 py-16 "
      >
        <motion.h2
          variants={itemVariants}
          className="text-3xl font-bold mb-12 text-center"
        >
          Our <span className="text-blue-600">Community</span> in Numbers
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-css-4 gap-6 text-center">
          {[
            {
              icon: <FaUsers className="text-4xl text-blue-600 mx-auto mb-3" />,
              number: "10,000+",
              label: "Active Members",
            },
            {
              icon: (
                <FaQuestionCircle className="text-4xl text-blue-600 mx-auto mb-3" />
              ),
              number: "25,000+",
              label: "Questions Answered",
            },
            {
              icon: (
                <FaUniversity className="text-4xl text-blue-600 mx-auto mb-3" />
              ),
              number: "50+",
              label: "Universities",
            },
            {
              icon: (
                <FaGraduationCap className="text-4xl text-blue-600 mx-auto mb-3" />
              ),
              number: "100+",
              label: "Subjects",
            },
          ].map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{
                y: -5,
                boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
              }}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all"
            >
              {stat.icon}
              <h3 className="text-2xl font-bold">{stat.number}</h3>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* features redesign */}
      {/* ==== Features Section ==== */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeIn}
        className="w-full bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-8 lg:px-16">
          <motion.h2
            variants={itemVariants}
            className="text-3xl font-bold mb-4 text-center"
          >
            Why Choose <span className="text-blue-600">Edunika</span>?
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto text-center"
          >
            We provide the best platform for educational discussions in
            Bangladesh
          </motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Feature Card */}
            <motion.div
              variants={slideInFromLeft}
              whileHover={{ scale: 1.03 }}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2 border-t-4 border-blue-600">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FaRegLightbulb className="text-2xl text-blue-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Free Resources</h3>
              <p className="text-black">Access free notes, books & study resources</p>
            </motion.div>

            <motion.div
              variants={fadeIn}
              whileHover={{ scale: 1.03 }}
              className="bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2 border-t-4 border-blue-600">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FaWeixin className="text-2xl text-blue-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Discussions</h3>
              <p className="text-gray-600">Join discussions & ask academic questions</p>
            </motion.div>

            <motion.div
              variants={fadeIn}
              whileHover={{ scale: 1.03 }}
              className="bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2 border-t-4 border-blue-600">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FaChalkboardTeacher className="text-2xl text-blue-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Mentorship</h3>
              <p className="text-gray-600">Connect with teachers & mentors</p>
            </motion.div>

            <motion.div
              variants={slideInFromRight}
              whileHover={{ scale: 1.03 }}
              className="bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-2 border-t-4 border-blue-600">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <FaUserFriends className="text-2xl text-blue-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Collaboration</h3>
              <p className="text-gray-600">Collaborate with students across Bangladesh</p>
            </motion.div>

          </div>
        </div>
      </motion.section>

      {/* Popular Forums Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="py-16"
      >
        <div className="container mx-auto px-4 lg:px-20">
          <motion.h2
            variants={itemVariants}
            className="text-3xl font-bold mb-4 text-center"
          >
            Popular <span className="text-blue-600">Discussion</span> Forums
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto text-center"
          >
            Join active conversations in our most engaged communities
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "University Admissions",
                desc: "Discuss admission procedures, requirements, and deadlines",
                icon: <FaUniversity className="text-3xl text-blue-600" />,
                color: "bg-blue-100",
              },
              {
                title: "Academic Research",
                desc: "Share research papers, methodologies, and findings",
                icon: <FaBook className="text-3xl text-blue-600" />,
                color: "bg-blue-100",
              },
              {
                title: "Career Guidance",
                desc: "Get advice on career paths, internships, and job opportunities",
                icon: <FaChartLine className="text-3xl text-blue-600" />,
                color: "bg-blue-100",
              },
              {
                title: "STEM Education",
                desc: "Science, Technology, Engineering, and Mathematics discussions",
                icon: <FaMicroscope className="text-3xl text-blue-600" />,
                color: "bg-blue-100",
              },
              {
                title: "Scholarships",
                desc: "Find and discuss scholarship opportunities in Bangladesh",
                icon: <FaGraduationCap className="text-3xl text-blue-600" />,
                color: "bg-blue-100",
              },
              {
                title: "Online Learning",
                desc: "Platforms, courses, and digital education resources",
                icon: <FaLaptopCode className="text-3xl text-blue-600" />,
                color: "bg-blue-100",
              },
            ].map((forum, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{
                  y: -5,
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                }}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all"
              >
                <div className="flex items-start space-x-4">
                  <div className={`${forum.color} p-3 rounded-full`}>
                    {forum.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-2">{forum.title}</h3>
                    <p className="text-gray-600">{forum.desc}</p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ x: 5 }}
                  className="mt-4 text-blue-600 hover:text-blue-800 font-medium flex items-center"
                >
                  Browse Discussions <span className="ml-1">→</span>
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Testimonials Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="py-16 text-white bg-blue-700"
      >
        <div className="container px-4 mx-auto lg:px-2">
          <h2 className="mb-12 text-3xl font-bold text-center">
            What Our <span className="text-yellow-300">Community</span> Says
          </h2>

          {/* PrimeReact Carousel */}
          <Carousel
            value={JSON.parse(jsonTestimonials)}
            itemTemplate={testimonialTemplate}
            numVisible={3}
            numScroll={1}
            circular
            autoplayInterval={5000}
            className="!px-4"
            responsiveOptions={[
              {
                breakpoint: '1024px',
                numVisible: 2,
                numScroll: 1
              },
              {
                breakpoint: '640px',
                numVisible: 1,
                numScroll: 1
              }
            ]}
          />
        </div>
      </motion.section>

      {/* Featured Resources */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={containerVariants}
        className="container mx-auto px-4 py-16 lg:px-20"
      >
        <motion.h2
          variants={itemVariants}
          className="text-3xl font-bold mb-4 text-center"
        >
          Featured <span className="text-blue-600">Educational</span> Resources
        </motion.h2>
        <motion.p
          variants={itemVariants}
          className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto text-center"
        >
          Curated learning materials for Bangladeshi students
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Bangladesh University Rankings 2023",
              category: "Guide",
              color: "bg-blue-600",
            },
            {
              title: "Scholarship Opportunities for Bangladeshi Students",
              category: "Scholarship",
              color: "bg-green-600",
            },
            {
              title: "How to Write a Research Paper - Complete Guide",
              category: "Research",
              color: "bg-purple-600",
            },
            {
              title: "Public vs Private Universities in Bangladesh",
              category: "Analysis",
              color: "bg-red-600",
            },
            {
              title: "STEM Career Paths in Bangladesh",
              category: "Career",
              color: "bg-yellow-600",
            },
            {
              title: "Preparing for University Admission Tests",
              category: "Admission",
              color: "bg-indigo-600",
            },
          ].map((resource, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all overflow-hidden"
            >
              <div className={`h-2 ${resource.color}`}></div>
              <div className="p-6">
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded-full ${resource.color} text-white`}
                >
                  {resource.category}
                </span>
                <h3 className="text-xl font-bold mt-3 mb-4">
                  {resource.title}
                </h3>
                <motion.button
                  whileHover={{ x: 5 }}
                  className="text-blue-600 hover:text-blue-800 font-medium flex items-center"
                >
                  {/* View Resource <span className="ml-1">→</span> */}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* University Partners Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="bg-gray-100 py-16"
      >
        <div className="container mx-auto px-4 lg:px-20">
          <h2 className="text-3xl font-bold mb-12 text-center">
            Partner <span className="text-blue-600">Universities</span>
          </h2>

          <Slider/>
        </div>
      </motion.section>

      {/* Call to Action */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20"
      >
        <div className="container mx-auto px-4 text-center lg:px-20">
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-3xl md:text-4xl font-bold mb-6"
          >
            Ready to Join Our{" "}
            <span className="text-yellow-300">Educational</span> Community?
          </motion.h2>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-xl mb-8 max-w-2xl mx-auto"
          >
            Connect with students, teachers, and researchers across Bangladesh
            to share knowledge and grow together.
          </motion.p>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4"
          >
            <motion.button
              onClick={() => navigate("/register")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-700 hover:bg-gray-100 px-8 py-4 rounded-md font-bold text-lg shadow-lg"
            >
              Register Now - It's Free!
            </motion.button>
            <motion.button
              onClick={() => navigate("/about")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-white hover:bg-blue-800 px-8 py-4 rounded-md font-bold text-lg shadow-lg"
            >
              Learn More About Edunika
            </motion.button>
          </motion.div>
        </div>
      </motion.section>

   
    </div>
  );
};

export default Home;
