import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiGithub } from 'react-icons/fi';

const Footer = () => {
  const socialLinks = [
    { icon: <FiFacebook />, label: 'Facebook' },
    { icon: <FiTwitter />, label: 'Twitter' },
    { icon: <FiInstagram />, label: 'Instagram' },
    { icon: <FiLinkedin />, label: 'LinkedIn' },
    { icon: <FiGithub />, label: 'GitHub' }
  ];

  const footerLinks = [
    {
      title: 'Services',
      links: ['Web Development', 'Mobile Apps', 'UI/UX Design', 'Digital Marketing']
    },
    {
      title: 'Company',
      links: ['About Us', 'Careers', 'Blog', 'Contact']
    },
    {
      title: 'Legal',
      links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy']
    }
  ];

  return (
    <footer className="bg-dark-200 text-gray-300">
      <div className="container-custom section-padding">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-purple-500 rounded-xl" />
              <span className="text-2xl font-bold text-white">Nexus</span>
            </div>
            <p className="mb-8 max-w-md">
              We create digital experiences that inspire, engage, and convert. 
              Let's build something amazing together.
            </p>
            
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-dark-100 hover:bg-primary-500 flex items-center justify-center transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {footerLinks.map((column, index) => (
            <div key={index}>
              <h4 className="text-white font-bold text-lg mb-6">{column.title}</h4>
              <ul className="space-y-3">
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href="#"
                      className="hover:text-primary-500 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p>&copy; {new Date().getFullYear()} Nexus Studio. All rights reserved.</p>
            <p className="mt-4 md:mt-0">
              Made with ❤️ by{' '}
              <a href="#" className="text-primary-500 hover:underline">
                Nexus Team
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;