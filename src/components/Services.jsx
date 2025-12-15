import React from 'react';
import { FiCode, FiSmartphone, FiBarChart2, FiCloud, FiShield, FiUsers } from 'react-icons/fi';

const Services = () => {
  const services = [
    {
      icon: <FiCode size={28} />,
      title: 'Web Development',
      description: 'Modern, responsive websites with cutting-edge technologies.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <FiSmartphone size={28} />,
      title: 'Mobile Apps',
      description: 'iOS & Android applications that users love.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <FiBarChart2 size={28} />,
      title: 'Digital Marketing',
      description: 'Data-driven strategies to grow your business.',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: <FiCloud size={28} />,
      title: 'Cloud Solutions',
      description: 'Scalable infrastructure for your digital needs.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <FiShield size={28} />,
      title: 'Cyber Security',
      description: 'Protect your digital assets with our expertise.',
      color: 'from-red-500 to-rose-500'
    },
    {
      icon: <FiUsers size={28} />,
      title: 'UI/UX Design',
      description: 'Beautiful interfaces that enhance user experience.',
      color: 'from-indigo-500 to-purple-500'
    }
  ];

  return (
    <section id="services" className="section-padding bg-gray-50 dark:bg-dark-200">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Our <span className="text-primary-500">Services</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            We offer a comprehensive suite of digital solutions to transform your business
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-white dark:bg-dark-100 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <div className="text-white">{service.icon}</div>
              </div>
              
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {service.description}
              </p>
              
              <button className="text-primary-500 font-semibold inline-flex items-center group-hover:underline">
                Learn more →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;