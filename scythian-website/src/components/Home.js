import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  const features = [
    {
      icon: '🏹',
      title: 'Legendary Warriors',
      description: 'Among the first nomadic horse-riding cultures, feared by ancient empires for exceptional archery skills.',
      color: 'from-red-600 to-orange-600'
    },
    {
      icon: '🎨',
      title: 'Rich Culture',
      description: 'Known for intricate gold artwork, unique tattooing traditions, and complex burial rituals.',
      color: 'from-purple-600 to-pink-600'
    },
    {
      icon: '🌍',
      title: 'Vast Territory',
      description: 'From the Black Sea to Siberia, dominated the Eurasian steppe for over 700 years.',
      color: 'from-blue-600 to-cyan-600'
    }
  ];

  const facts = [
    '🏺 First to master mounted archery in warfare',
    '👑 Women fought alongside men - inspiration for Amazon legends',
    '⚱️ Created elaborate burial mounds called "kurgans"',
    '🎭 No written language - known through Greek and Persian records',
    '💎 Incredible gold artifacts found in Siberian permafrost'
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-amber-700 via-amber-800 to-stone-900 rounded-2xl overflow-hidden shadow-2xl mb-12">
        <div className="absolute inset-0 bg-black opacity-30"></div>
        <div className="relative p-12 text-center text-white">
          <div className="text-6xl mb-4 animate-bounce">⚔️</div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">The Mighty Scythians</h1>
          <p className="text-xl md:text-2xl mb-6">Masters of the Eurasian Steppe | 900 BCE - 200 CE</p>
          <Link 
            to="/history" 
            className="inline-block bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-8 rounded-lg transition transform hover:scale-105 shadow-lg"
          >
            Explore Their Legacy
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {features.map((feature, index) => (
          <div 
            key={index}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <div className={`bg-gradient-to-r ${feature.color} p-6 text-center`}>
              <div className="text-5xl mb-2">{feature.icon}</div>
              <h3 className="text-xl font-bold text-white">{feature.title}</h3>
            </div>
            <div className="p-6">
              <p className="text-gray-700">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Facts */}
      <div className="bg-gradient-to-r from-amber-100 to-orange-100 rounded-xl p-8 shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-6 text-stone-800">Quick Facts</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {facts.map((fact, index) => (
            <div key={index} className="flex items-center space-x-3 bg-white rounded-lg p-3 shadow">
              <span className="text-2xl">{fact.split(' ')[0]}</span>
              <span className="text-gray-700">{fact.substring(fact.indexOf(' ') + 1)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;