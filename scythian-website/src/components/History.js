import React from 'react';

function History() {
  const timelineEvents = [
    {
      year: 'c. 900 BCE',
      title: 'Origins',
      description: 'Scythians emerge from Central Asia, migrating westward into the Pontic Steppe.',
      color: 'border-amber-500'
    },
    {
      year: '7th-6th Century BCE',
      title: 'Peak Power',
      description: 'Dominate Eurasian steppe from Carpathian Mountains to China.',
      color: 'border-orange-500'
    },
    {
      year: '513 BCE',
      title: 'War with Persia',
      description: 'Strategic victory against Darius the Great using hit-and-run tactics.',
      color: 'border-red-500'
    },
    {
      year: '339 BCE',
      title: 'Conflict with Macedon',
      description: 'King Ateas defeated by Philip II of Macedon.',
      color: 'border-purple-500'
    },
    {
      year: 'c. 200 BCE - 200 CE',
      title: 'Decline',
      description: 'Gradually absorbed by Sarmatians and other groups.',
      color: 'border-stone-500'
    }
  ];

  const historicalSites = [
    {
      name: 'Pazyryk Burials',
      location: 'Siberia',
      description: 'Frozen tombs preserving tattoos and textiles',
      icon: '❄️'
    },
    {
      name: 'Chertomlyk Kurgan',
      location: 'Ukraine',
      description: 'Massive royal burial mound',
      icon: '⛰️'
    },
    {
      name: 'Kul-Oba',
      location: 'Crimea',
      description: 'Rich gold artifacts in Hermitage Museum',
      icon: '🏛️'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-4">📜 History of the Scythians</h1>
        <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
      </div>

      {/* Timeline */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold mb-8 text-stone-700">Historical Timeline</h2>
        <div className="space-y-6">
          {timelineEvents.map((event, index) => (
            <div key={index} className={`relative pl-8 border-l-4 ${event.color} hover:bg-white rounded-lg transition p-4`}>
              <div className="absolute -left-3 top-4 w-6 h-6 bg-amber-500 rounded-full"></div>
              <div className="mb-2">
                <span className="text-amber-700 font-bold">{event.year}</span>
                <h3 className="text-xl font-bold text-stone-800 mt-1">{event.title}</h3>
              </div>
              <p className="text-gray-700">{event.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Major Conflicts */}
      <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-8 mb-12 shadow-lg">
        <h2 className="text-3xl font-bold mb-6 text-stone-800">⚔️ Major Conflicts</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg p-4 shadow">
            <h3 className="font-bold text-xl mb-2">War with Persia (513 BCE)</h3>
            <p className="text-gray-700">Strategic victory against Darius I using guerrilla tactics</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow">
            <h3 className="font-bold text-xl mb-2">Alliance with Athens</h3>
            <p className="text-gray-700">Served as elite mercenary archers</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow">
            <h3 className="font-bold text-xl mb-2">Conflict with Macedon (339 BCE)</h3>
            <p className="text-gray-700">King Ateas defeated by Philip II</p>
          </div>
          <div className="bg-white rounded-lg p-4 shadow">
            <h3 className="font-bold text-xl mb-2">Sarmatian Pressure (c. 200 BCE)</h3>
            <p className="text-gray-700">Gradual displacement by related tribes</p>
          </div>
        </div>
      </div>

      {/* Historical Sites */}
      <div>
        <h2 className="text-3xl font-bold mb-6 text-stone-700">🏛️ Key Archaeological Sites</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {historicalSites.map((site, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <div className="bg-amber-100 p-4 text-center">
                <span className="text-4xl">{site.icon}</span>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-xl mb-1">{site.name}</h3>
                <p className="text-amber-600 text-sm mb-2">{site.location}</p>
                <p className="text-gray-700">{site.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default History;