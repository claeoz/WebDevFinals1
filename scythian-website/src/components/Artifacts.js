import React, { useState } from 'react';

function Artifacts() {
  const [selectedArtifact, setSelectedArtifact] = useState(null);

  const artifacts = [
    {
      id: 1,
      name: "Golden Stag Plaque",
      period: "5th Century BCE",
      location: "Kostromskaya Kurgan, Russia",
      description: "A stunning gold plaque depicting a stag in the characteristic Scythian 'flying gallop' pose.",
      significance: "Masterpiece of Scythian animal-style art",
      icon: "🦌"
    },
    {
      id: 2,
      name: "Pazyryk Carpet",
      period: "5th Century BCE",
      location: "Pazyryk Valley, Siberia",
      description: "The oldest surviving knotted carpet in the world, preserved in frozen tomb ice.",
      significance: "World's oldest surviving carpet",
      icon: "🪢"
    },
    {
      id: 3,
      name: "Chertomlyk Vase",
      period: "4th Century BCE",
      location: "Chertomlyk Kurgan, Ukraine",
      description: "Silver vase showing Scythian warriors in peaceful scenes.",
      significance: "Insight into Scythian daily life",
      icon: "🏺"
    },
    {
      id: 4,
      name: "Scythian Ice Maiden",
      period: "5th Century BCE",
      location: "Ukok Plateau, Siberia",
      description: "Preserved tattooed mummy of a young Scythian woman.",
      significance: "Best preserved Scythian burial",
      icon: "🗿"
    },
    {
      id: 5,
      name: "Scythian Comb",
      period: "4th Century BCE",
      location: "Solokha Kurgan, Ukraine",
      description: "Gold comb showing a battle scene between Scythian warriors.",
      significance: "Masterpiece of Scythian goldwork",
      icon: "⚔️"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-stone-800 mb-4">🏺 Famous Scythian Artifacts</h1>
        <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
        <p className="text-gray-600 mt-4 text-lg">Click on any artifact to learn more</p>
      </div>

      {/* Artifacts Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {artifacts.map(artifact => (
          <div 
            key={artifact.id} 
            className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transform transition hover:scale-105 hover:shadow-2xl"
            onClick={() => setSelectedArtifact(artifact)}
          >
            <div className="bg-gradient-to-r from-amber-600 to-orange-600 p-4 text-white">
              <div className="flex justify-between items-center">
                <span className="text-4xl">{artifact.icon}</span>
                <span className="text-sm bg-white bg-opacity-30 px-2 py-1 rounded">{artifact.period}</span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-xl mb-2 text-stone-800">{artifact.name}</h3>
              <p className="text-amber-600 text-sm mb-2">{artifact.location}</p>
              <p className="text-gray-700 text-sm">{artifact.description}</p>
              <button className="mt-4 text-amber-600 hover:text-amber-700 font-semibold">
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedArtifact && (
        <>
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={() => setSelectedArtifact(null)}></div>
          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-2xl z-50 w-full max-w-2xl p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="text-5xl mb-2">{selectedArtifact.icon}</div>
                <h2 className="text-3xl font-bold text-stone-800">{selectedArtifact.name}</h2>
              </div>
              <button onClick={() => setSelectedArtifact(null)} className="text-gray-500 hover:text-gray-700 text-3xl">×</button>
            </div>
            <div className="mb-4">
              <span className="inline-block bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-sm font-semibold mr-2">{selectedArtifact.period}</span>
              <span className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">{selectedArtifact.location}</span>
            </div>
            <div className="mb-4">
              <h3 className="font-bold text-xl mb-2">Description</h3>
              <p className="text-gray-700">{selectedArtifact.description}</p>
            </div>
            <div className="mb-4">
              <h3 className="font-bold text-xl mb-2">Significance</h3>
              <p className="text-gray-700">{selectedArtifact.significance}</p>
            </div>
            <button onClick={() => setSelectedArtifact(null)} className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold py-3 rounded-lg hover:from-amber-700 hover:to-orange-700 transition">
              Close
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Artifacts;