
import React, { useState } from 'react';
import Modal from './Modal';

const Header: React.FC = () => {
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const navLinks = ['About', 'Contact', 'Guide', 'Privacy Policy', 'Terms of Service', 'DMCA'];

  const getModalContent = (modalName: string) => {
    switch (modalName) {
      case 'About':
        return {
          title: 'About This Tool',
          content: 'This Advanced Favicon Generator is a free, client-side tool built with React and Tailwind CSS. All processing is done in your browser, ensuring your data remains private. Created by HSINI MOHAMED.'
        };
      case 'Contact':
        return {
            title: 'Contact Us',
            content: 'For any inquiries, suggestions, or feedback, please reach out via email at hsini.web@gmail.com. We appreciate your input!'
        };
      case 'Guide':
        return {
            title: 'How to Use',
            content: '1. Choose a generator: Image, Text, or Emoji. 2. Follow the on-screen instructions to customize your favicon. 3. Preview the generated icons in different sizes. 4. Click the download buttons to save your new favicons.'
        };
       case 'Privacy Policy':
        return {
            title: 'Privacy Policy',
            content: 'We respect your privacy. This application operates entirely within your browser. No images, text, or any other data you provide are ever uploaded to our servers. Everything stays on your computer.'
        };
      case 'Terms of Service':
          return {
              title: 'Terms of Service',
              content: 'This tool is provided free of charge and "as is" without any warranties. By using this service, you agree not to use it for any illegal purposes. We are not liable for any issues that may arise from its use.'
          };
      case 'DMCA':
        return {
            title: 'DMCA Policy',
            content: 'This tool does not host any user content. All generated content is created and downloaded by the user on their own device. If you believe there is an issue, please contact us at hsini.web@gmail.com with relevant details.'
        };
      default:
        return { title: '', content: '' };
    }
  };
  
  const currentModal = getModalContent(activeModal || '');

  return (
    <>
      <header className="bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
        <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
          <a href="/" className="flex items-center space-x-2">
             {/* FIX: Replaced 'class' with 'className' for proper JSX syntax */}
             <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-xl">F</div>
            <span className="text-xl font-bold">Advanced Favicon Generator</span>
          </a>
          <div className="hidden md:flex items-center space-x-4">
            {navLinks.map(link => (
              <button key={link} onClick={() => setActiveModal(link)} className="text-gray-300 hover:text-white transition-colors">{link}</button>
            ))}
          </div>
          <div className="md:hidden">
             {/* Mobile menu could be implemented here */}
          </div>
        </nav>
      </header>
      {activeModal && (
        <Modal title={currentModal.title} onClose={() => setActiveModal(null)}>
          <p>{currentModal.content}</p>
        </Modal>
      )}
    </>
  );
};

export default Header;