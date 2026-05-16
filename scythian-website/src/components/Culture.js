import React from 'react';

function Culture() {
  const cultureCards = [
    {
      icon: '🏹',
      title: 'Military Culture',
      description: 'Legendary archers using composite bows that could shoot up to 500 meters. First to perfect the "Parthian shot" - shooting backwards while appearing to retreat.',
      color: 'from-red-500 to-red-700'
    },
    {
      icon: '🎨',
      title: 'Art & Tattoos',
      description: 'Famous "animal style" art - dynamic depictions of stags, eagles, and mythical beasts. Elite warriors had intricate tattoos preserved in frozen burials.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: '👑',
      title: 'Burial Rituals',
      description: 'Elaborate burials in "kurgans" with horses, servants, and treasures. Herodotus describes funeral games and ritual sacrifices.',
      color: 'from-amber-600 to-orange-600'
    }
  ];

  const customs = [
    { custom: 'Hemp seed steam baths', description: 'Ritual purification and relaxation' },
    { custom: 'Drinking from enemy skulls', description: 'Showing respect and celebrating victory' },
    { custom: 'Amazon warriors', description: 'Women fought alongside men in battle' },
    { custom: 'Horse sacrifices', description: 'Buried with elite for afterlife journey' },
    { custom: 'Gold adornment', description: 'Gold covered nearly every aspect of royal life' }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-4">🎭 Scythian Culture & Society</h1>
        <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
      </div>

      {/* Culture Cards */}
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {cultureCards.map((card, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1">
            <div className={`bg-gradient-to-r ${card.color} p-6 text-center text-white`}>
              <div className="text-5xl mb-2">{card.icon}</div>
              <h3 className="text-xl font-bold">{card.title}</h3>
            </div>
            <div className="p-6">
              <p className="text-gray-700">{card.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Daily Life Section */}
      <div className="bg-gradient-to-r from-teal-50 to-emerald-50 rounded-xl p-8 mb-12 shadow-lg">
        <h2 className="text-3xl font-bold mb-4 text-stone-800">🏕️ Daily Life</h2>
        <p className="text-gray-700 mb-4">Scythians were nomadic pastoralists, living in felt-covered wagons and tents. Their diet consisted primarily of horse meat, cheese, and fermented mare's milk (koumiss). Both men and women wore trousers and pointed hoods, practical for horseback riding.</p>
      </div>

      {/* Customs Grid */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold mb-6 text-stone-700">Fascinating Customs</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {customs.map((item, index) => (
            <div key={index} className="bg-white rounded-lg p-4 shadow hover:shadow-md transition">
              <h3 className="font-bold text-amber-700 mb-2">{item.custom}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Culture;