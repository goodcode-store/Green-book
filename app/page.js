"use client"

// pages/index.js
import Head from 'next/head';
import { useState } from 'react';

export default function Home() {
  const [walletConnected, setWalletConnected] = useState(false);
  
  const connectWallet = () => {
    // This would be replaced with actual wallet connection logic
    setWalletConnected(true);
    alert('Wallet connection would happen here in a real implementation');
  };

  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <Head>
        <title>ΔlieπFlΦw $pac€ DAO - Web 5 Innovation</title>
        <meta name="description" content="A DAO focused on energy efficiency, innovation, and sustainability" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <header className="sticky top-0 z-50  ">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center overflow-hidden">
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-black">
                <path fill="currentColor" d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M7.07,18.28C7.5,17.38 10.12,16.5 12,16.5C13.88,16.5 16.5,17.38 16.93,18.28C15.57,19.36 13.86,20 12,20C10.14,20 8.43,19.36 7.07,18.28M18.36,16.83C16.93,15.09 13.46,14.5 12,14.5C10.54,14.5 7.07,15.09 5.64,16.83C4.62,15.5 4,13.82 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,13.82 19.38,15.5 18.36,16.83M12,6C10.06,6 8.5,7.56 8.5,9.5C8.5,11.44 10.06,13 12,13C13.94,13 15.5,11.44 15.5,9.5C15.5,7.56 13.94,6 12,6M12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11Z" />
              </svg>
            </div>
            <span className="text-lg font-bold">ΔlieπFlΦw $pac€ <span className="text-green-400">DAO</span></span>
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="hover:text-green-400 transition-colors">Home</a>
            <a href="#about" className="hover:text-green-400 transition-colors">About</a>
            <a href="#offerings" className="hover:text-green-400 transition-colors">Offerings</a>
            <a href="#join" className="hover:text-green-400 transition-colors">Join</a>
          </nav>
          <button 
            onClick={connectWallet}
            className="bg-green-500 hover:bg-green-600 text-black font-medium py-2 px-4 rounded-md transition-colors"
          >
            {walletConnected ? 'Wallet Connected' : 'Connect Wallet'}
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section style={{ backgroundImage: "url('/space.jpg')" }} className="relative bg-no-repeat bg-cover h-screen flex items-center">
          <div className="absolute inset-0 z-0">
            {/* This would be replaced with an actual image */}
            <div className="w-full h-full bg-gradient-to-br from-green-900 via-green-900/30 to-black overflow-hidden">
              <div className="absolute inset-0 opacity-30">
                {/* Star animation background */}
                <div className="stars"></div>
                <div className="stars2"></div>
                <div className="stars3"></div>
              </div>
            </div>
          </div>
          
          <div className="relative container mx-auto px-4 z-10 flex items-center justify-center min-h-screen">
      {/* Rotating Globe */}
      <div className="absolute left-10 top-10 w-32 h-32 bg-gradient-to-r from-green-400 to-white rounded-full shadow-lg animate-spin-slow opacity-80"></div>
      <div className="absolute right-10 bottom-10 w-24 h-24 bg-gradient-to-r from-green-300 to-white rounded-full shadow-md animate-pulse opacity-70"></div>

      <div className="max-w-3xl text-center relative z-10">
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          <span className="text-white">Green Book: </span>
          <span className="text-green-400">ΔlieπFlΦw $pac€</span>
          <span className="text-white"> DAO</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200">
          Discover & Explore the DAO:
          <span className="block text-green-400 font-semibold mt-2">Benefits, Profits, and Advantages!</span>
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-green-500 hover:bg-green-600 text-black font-medium py-3 px-6 rounded-md transition-colors">
            Start Here
          </button>
          <button className="border border-green-500 hover:bg-green-500/10 text-green-400 font-medium py-3 px-6 rounded-md transition-colors">
            Learn More
          </button>
        </div>
      </div>
    </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 bg-black">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What is <span className="text-green-400">ΔlieπFlΦw $pac€ DAO</span>?</h2>
              <div className="w-24 h-1 bg-green-500 mx-auto"></div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <p className="text-lg mb-6">
                  Enter the space-time of the omniverse here and now: where creativity flourishes, innovation thrives, and ancient wisdom merges with cutting-edge technologies. We are visionaries building a better world—creating a present that is more efficient, innovative, and sustainable through balance.
                </p>
                <p className="text-lg mb-6">
                  ΔlieπFlΦw $pac€ DAO is a decentralized family creating a more efficient, innovative, and sustainable present. We merge ancient wisdom with cutting-edge technologies such as:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-green-400 mr-2">✅</span>
                    <span>Blockchain Networks (Web 3)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-2">✅</span>
                    <span>Neural Networks & Artificial Intelligence (Web 4)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-400 mr-2">✅</span>
                    <span>Quantum Computing (Web 5)</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-lg overflow-hidden h-80 bg-gradient-to-br from-green-900/30 via-green-700/20 to-black border border-green-500/30 relative">
                {/* Space-themed visualization placeholder */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-green-400 to-green-600 animate-pulse opacity-70 blur-sm"></div>
                  <div className="absolute w-24 h-24 rounded-full bg-black flex items-center justify-center">
                    <span className="text-green-400 text-4xl font-bold">Φ</span>
                  </div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="border-2 border-green-500/30 rounded-full w-48 h-48 animate-spin-slow"></div>
                  <div className="absolute border border-green-400/20 rounded-full w-64 h-64 animate-spin-slower"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Technologies Section */}
        <section className="py-20 bg-gradient-to-b from-black to-green-900/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our <span className="text-green-400">Ecosystem</span></h2>
              <div className="w-24 h-1 bg-green-500 mx-auto mb-6"></div>
              <p className="max-w-3xl mx-auto text-lg text-gray-300">
                Our mutualist cooperative functions like a symbiotic society, transforming how entities and individuals collaborate, interact, and create value.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { title: "Decentralized Science", icon: "🧬", id: "DeSci" },
                { title: "Biological Finance", icon: "🌱", id: "BioFi" },
                { title: "Decentralized Finance", icon: "💰", id: "DeFi" },
                { title: "Regenerative Finance", icon: "♻️", id: "ReFi" },
                { title: "Decentralized Infrastructure", icon: "🏗️", id: "DePin" },
                { title: "Real-World Asset Tokenization", icon: "🏢", id: "RWA" },
                { title: "Quantum Financial Systems", icon: "⚛️", id: "QFS" },
                { title: "Social Finance", icon: "👥", id: "SocialFi" },
                { title: "Traditional Finance", icon: "🏦", id: "TradFi" },
              ].map((tech, index) => (
                <div 
                  key={index} 
                  className="bg-black/70 border border-green-500/30 rounded-lg p-6 hover:border-green-500 transition-all hover:transform hover:scale-105"
                >
                  <div className="text-4xl mb-4">{tech.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{tech.title}</h3>
                  <p className="text-gray-400">{tech.id}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Offerings Section */}
        <section id="offerings" className="py-20 bg-black">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What Do <span className="text-green-400">We Offer</span>?</h2>
              <div className="w-24 h-1 bg-green-500 mx-auto mb-6"></div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  icon: "🔹",
                  title: "Connect with a global community",
                  description: "We bring together like-minded individuals who share passions and innovative ideas, contributing to a more harmonious, efficient, and sustainable present."
                },
                {
                  icon: "🔹",
                  title: "Exclusive experiences",
                  description: "Enjoy competitions, events, workshops, resources, and services designed to enhance well-being and personal growth."
                },
                {
                  icon: "🔹",
                  title: "Explore cutting-edge technologies",
                  description: "Discover the latest trends in blockchain, quantum computing, and artificial intelligence to achieve greater financial gains."
                },
                {
                  icon: "🔹",
                  title: "Participate in impactful projects",
                  description: "Collaborate on initiatives tackling urgent global challenges to enjoy greater benefits and sustainable privileges."
                }
              ].map((offering, index) => (
                <div key={index} className="flex items-start space-x-4 p-6 bg-green-900/10 border border-green-500/20 rounded-lg hover:border-green-500/50 transition-all">
                  <div className="text-green-400 text-xl">{offering.icon}</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{offering.title}</h3>
                    <p className="text-gray-300">{offering.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-20 bg-gradient-to-b from-black to-green-900/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our <span className="text-green-400">Mission</span></h2>
              <div className="w-24 h-1 bg-green-500 mx-auto mb-6"></div>
            </div>
            
            <div className="bg-black/70 border border-green-500/30 rounded-lg p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
              
              <p className="text-lg mb-6 relative z-10">
                Our mission is to lead the transition toward Web 5, powered by quantum computing and advanced renewable energy sources.
                We are creating a hybrid ecosystem that respects consciousness and energy—from cosmos to planet—fostering a harmonious 
                present and a prosperous future.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 relative z-10">
                {[
                  {
                    title: "Quality of Life & Empowerment",
                    description: "We actively involve all community members, providing them with the tools to co-create."
                  },
                  {
                    title: "Honesty, Transparency & Sustainable Synergy",
                    description: "We embrace creativity and innovation to develop holistic, efficient, and sustainable solutions."
                  },
                  {
                    title: "Wisdom & Innovation",
                    description: "We combine ancestral knowledge with cutting-edge technology to create higher-quality solutions."
                  }
                ].map((value, index) => (
                  <div key={index} className="p-5 bg-green-900/10 border border-green-500/20 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2 text-green-400">{value.title}</h3>
                    <p className="text-gray-300">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Join Section */}
        <section id="join" className="py-20 bg-black">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the <span className="text-green-400">Green Re-Evolution!</span></h2>
              <div className="w-24 h-1 bg-green-500 mx-auto mb-6"></div>
              <p className="max-w-2xl mx-auto text-lg">
                Ready to be part of the change? Connect your wallet and join the community to earn rewards for saving—with guarantees, 
                while maintaining privacy and security!
              </p>
            </div>
            
            <div className="max-w-md mx-auto">
              <div className="bg-gradient-to-br from-green-900/30 to-black border border-green-500/30 rounded-lg p-8">
                <button
                  onClick={connectWallet}
                  className="w-full bg-green-500 hover:bg-green-600 text-black font-bold py-3 px-6 rounded-md transition-colors flex items-center justify-center space-x-2"
                >
                  <span>Connect Wallet</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
                
                <p className="text-center text-sm text-gray-400 mt-4">
                  By connecting your wallet, you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-green-900/20 border-t border-green-500/20 py-10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                <span className="text-black font-bold">Φ</span>
              </div>
              <span className="font-bold">ΔlieπFlΦw $pac€ <span className="text-green-400">DAO</span></span>
            </div>
            
            <div className="flex space-x-6">
              <a href="#" className="text-gray-300 hover:text-green-400 transition-colors">Home</a>
              <a href="#about" className="text-gray-300 hover:text-green-400 transition-colors">About</a>
              <a href="#offerings" className="text-gray-300 hover:text-green-400 transition-colors">Offerings</a>
              <a href="#join" className="text-gray-300 hover:text-green-400 transition-colors">Join</a>
            </div>
            
            <div className="mt-4 md:mt-0 flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-green-400">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-300 hover:text-green-400">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a href="#" className="text-gray-300 hover:text-green-400">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div>
          </div>
          
          <div className="border-t border-green-500/20 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} ΔlieπFlΦw $pac€ DAO. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
        
        body {
          background-color: black;
          color: white;
          font-family: 'Arial', sans-serif;
        }
        
        .animate-spin-slow {
          animation: spin 15s linear infinite;
        }
        
        .animate-spin-slower {
          animation: spin 30s linear infinite;
        }
        
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        /* Star animation background */
        .stars, .stars2, .stars3 {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          height: 100%;
          display: block;
        }
        
        .stars {
          background: url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj4KICA8Y2lyY2xlIGN4PSIxIiBjeT0iMSIgcj0iMSIgZmlsbD0iI2ZmZiIvPgo8L3N2Zz4=');
          background-repeat: repeat;
          background-size: 200px 200px;
          animation: moveStars 50s linear infinite;
        }
        
        .stars2 {
          background: url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj4KICA8Y2lyY2xlIGN4PSIxIiBjeT0iMSIgcj0iMC41IiBmaWxsPSIjZmZmIi8+Cjwvc3ZnPg==');
          background-repeat: repeat;
          background-size: 300px 300px;
          animation: moveStars 100s linear infinite;
        }
        
        .stars3 {
          background: url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNTAgMjUwIj4KICA8Y2lyY2xlIGN4PSIxIiBjeT0iMSIgcj0iMC4yNSIgZmlsbD0iI2ZmZiIvPgo8L3N2Zz4=');
          background-repeat: repeat;
          background-size: 400px 400px;
          animation: moveStars 150s linear infinite;
        }
        
        @keyframes moveStars {
          0% {
            background-position: 0% 0%;
          }
          100% {
            background-position: 100% 100%;
          }
        }
      `}</style>
    </div>
  );
}