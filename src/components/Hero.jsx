import React from 'react';
import { FiArrowRight, FiPlay } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="section-padding pt-32">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-500/10 text-primary-500 font-medium mb-6">
              <div className="w-2 h-2 bg-primary-500 rounded-full mr-2 animate-pulse" />
              Welcome to Nexus Studio
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Where{' '}
              <span className="bg-gradient-to-r from-primary-500 via-purple-500 to-pink-500 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
                Digital Dreams
              </span>{' '}
              Become Reality
            </h1>
            
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              We craft exceptional digital experiences that blend stunning design 
              with cutting-edge technology to elevate your brand.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary inline-flex items-center justify-center">
                Start Project <FiArrowRight className="ml-2" />
              </button>
              
              <button className="btn-secondary inline-flex items-center justify-center">
                <FiPlay className="mr-2" /> Watch Demo
              </button>
            </div>
            
            <div className="mt-12 flex items-center space-x-8">
              <div>
                <div className="text-3xl font-bold">250+</div>
                <div className="text-gray-500">Projects</div>
              </div>
              <div>
                <div className="text-3xl font-bold">98%</div>
                <div className="text-gray-500">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-3xl font-bold">50+</div>
                <div className="text-gray-500">Awards</div>
              </div>
            </div>
          </motion.div>

          {/* Right Graphic */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10">
              <div className="bg-gradient-to-br from-primary-500/20 to-purple-500/20 rounded-3xl p-8 lg:p-12">
                <div className="grid grid-cols-2 gap-6">
                  {[1, 2, 3, 4].map((i) => (
                    <div 
                      key={i}
                      className={`bg-white/80 dark:bg-dark-100/80 backdrop-blur-sm rounded-2xl p-6 animate-float`}
                      style={{ animationDelay: `${i * 0.5}s` }}
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-purple-500 mb-4" />
                      <h3 className="font-bold mb-2">Service {i}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Description of service goes here
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute top-10 -left-10 w-20 h-20 bg-purple-500/20 rounded-full blur-xl" />
            <div className="absolute bottom-10 -right-10 w-32 h-32 bg-primary-500/20 rounded-full blur-xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;