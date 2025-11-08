
import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ImageGenerator from './components/ImageGenerator';
import TextGenerator from './components/TextGenerator';
import EmojiGenerator from './components/EmojiGenerator';
import SeoArticle from './components/SeoArticle';

type GeneratorMode = 'image' | 'text' | 'emoji' | null;

const GeneratorCard: React.FC<{ title: string; description: string; content: React.ReactNode; onClick: () => void; className: string }> = ({ title, description, content, onClick, className }) => (
  <div onClick={onClick} className={`rounded-lg p-6 text-white cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-2xl ${className}`}>
    <div className="text-6xl md:text-8xl font-bold mb-4">{content}</div>
    <h3 className="text-2xl font-bold mb-2">{title}</h3>
    <p className="text-gray-300">{description}</p>
  </div>
);

const App: React.FC = () => {
  const [activeGenerator, setActiveGenerator] = useState<GeneratorMode>(null);

  const renderGenerator = () => {
    switch (activeGenerator) {
      case 'image':
        return <ImageGenerator onBack={() => setActiveGenerator(null)} />;
      case 'text':
        return <TextGenerator onBack={() => setActiveGenerator(null)} />;
      case 'emoji':
        return <EmojiGenerator onBack={() => setActiveGenerator(null)} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col">
      <div className="absolute inset-0 -z-10 h-full w-full bg-gray-900 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
      <div className="absolute top-0 z-[-2] h-screen w-screen bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
      
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8 md:py-16 flex flex-col items-center justify-center">
        {activeGenerator ? (
          renderGenerator()
        ) : (
          <>
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight">The Only Favicon Generator You Need</h1>
              <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto">
                Quickly generate your favicon from text, image, or choose from hundreds of emojis.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl">
              <GeneratorCard
                title="Image"
                description="Already have a logo? Convert your image to the proper favicon format."
                content={<>PNG → ICO</>}
                onClick={() => setActiveGenerator('image')}
                className="bg-teal-500"
              />
              <GeneratorCard
                title="Text"
                description="Don't have a logo? Generate a favicon from scratch with just text."
                content={<>TEXT → ICO</>}
                onClick={() => setActiveGenerator('text')}
                className="bg-pink-500"
              />
              <GeneratorCard
                title="Emoji"
                description="Want to use an emoji? Choose from a list of hundreds to generate your favicon."
                content={<>😎 → ICO</>}
                onClick={() => setActiveGenerator('emoji')}
                className="bg-blue-500"
              />
            </div>
          </>
        )}
      </main>

      <SeoArticle />
      <Footer />
    </div>
  );
};

export default App;
