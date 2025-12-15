import React, { useState } from 'react';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop',
      tags: ['React', 'Node.js', 'MongoDB']
    },
    {
      id: 2,
      title: 'Fitness Mobile App',
      category: 'mobile',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w-800&auto=format&fit=crop',
      tags: ['React Native', 'Firebase']
    },
    {
      id: 3,
      title: 'Corporate Dashboard',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w-800&auto=format&fit=crop',
      tags: ['Vue.js', 'D3.js', 'Express']
    },
    {
      id: 4,
      title: 'Travel Booking System',
      category: 'web',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w-800&auto=format&fit=crop',
      tags: ['Next.js', 'GraphQL', 'PostgreSQL']
    },
    {
      id: 5,
      title: 'Social Media App',
      category: 'mobile',
      image: 'https://images.unsplash.com/photo-1611605698335-8b1569810432?w-800&auto=format&fit=crop',
      tags: ['Flutter', 'AWS', 'Socket.io']
    },
    {
      id: 6,
      title: 'AI Analytics Tool',
      category: 'ai',
      image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w-800&auto=format&fit=crop',
      tags: ['Python', 'TensorFlow', 'FastAPI']
    }
  ];

  const filters = ['all', 'web', 'mobile', 'ai'];

  return (
    <section id="portfolio" className="section-padding">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Our <span className="text-primary-500">Portfolio</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            See how we've helped businesses transform through digital innovation
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {filters.map((filterItem) => (
            <button
              key={filterItem}
              onClick={() => setFilter(filterItem)}
              className={`px-6 py-2 rounded-full font-medium capitalize transition-all ${
                filter === filterItem
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 dark:bg-dark-100 hover:bg-gray-200 dark:hover:bg-gray-800'
              }`}
            >
              {filterItem}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects
            .filter(p => filter === 'all' || p.category === filter)
            .map((project) => (
              <div 
                key={project.id}
                className="group relative overflow-hidden rounded-2xl bg-gray-100 dark:bg-dark-100"
              >
                {/* Image */}
                <div className="h-64 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <span 
                        key={i}
                        className="px-3 py-1 bg-primary-500/10 text-primary-500 rounded-full text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="text-primary-500 font-semibold inline-flex items-center">
                      View Project <FiExternalLink className="ml-2" />
                    </button>
                    <button className="p-2 rounded-full bg-white/20 backdrop-blur-sm">
                      <FiGithub />
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;