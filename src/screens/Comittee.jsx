import React from "react";
import pna from "../assets/pna.png";
import sochum from "../assets/sohum.png";
import unsc from "../assets/unsc.png";
import unwomen from "../assets/unwomen.png";
import who from "../assets/who.png";
import uncsw from "../assets/uncsw.png";
import press from "../assets/press.png";


const Committees = () => {
  const committees = [
    {
      acronym: "PNA",
      fullForm: "Pakistan National Assembly",
      description: "The lower house of the Parliament of Pakistan, responsible for legislation, oversight of the executive, and representation of the people. Simulates the actual political dynamics of Pakistan's parliamentary system with representation from major political parties.",
      icon: "🇵🇰",
      focus: "National Legislation & Governance",
      image: pna,
      alt: "Pakistan National Assembly"
    },
    {
      acronym: "UNSC",
      fullForm: "United Nations Security Council",
      description: "The primary body responsible for maintaining international peace and security. Has the power to make decisions that member states are obligated to implement under the UN Charter. Comprises 5 permanent members with veto power and 10 non-permanent members.",
      icon: "🛡️",
      focus: "International Peace & Security",
      image: unsc,
      alt: "UN Security Council"
    },
    {
      acronym: "UNHRC",
      fullForm: "The United Nations Human Rights Council",
      description: "The United Nations Human Rights Council (UNHRC) and its Advisory Committee are the primary bodies within the UN system responsible for promoting and protecting human rights globally",
      icon: "",
      focus: "United Nations Human Rights Council",
      image: unwomen,
      alt: "UN Women"
    },
    {
      acronym: "DISEC",
      fullForm: "The Disarmament and International Security Committee",
      description: "The Disarmament and International Security Committee (DISEC) is the First Committee of the United Nations General Assembly, established in 1945 to focus on global peace, security, and disarmament. As a main committee, all 193 UN Member States are represented to debate threats to peace, regulation of armaments, and to pass non-binding resolutions",
      icon: "",
      focus: "Disarmament and International Security Committee",
      image: sochum,
      alt: "SOCHUM Committee"
    },
    {
      acronym: "ww3",
      fullForm: "World war 3",
      description: "Recent 2026 discussions regarding a potential center on interconnected global conflicts and warnings from high-level officials, particularly regarding tensions involving Russia, Iran, China, and the U.S.. Committees and lawmakers are raising alarms over nuclear threats, with some perspectives suggesting the war has already begun through geopolitical instability",
      icon: "",
      focus: "world war 3",
      image: who,
      alt: "World Health Organization"
    },
 {
      acronym: "press crops",
      fullForm: "press crops",
      description: "The Press Corps is a specialized Model United Nations (MUN) committee where participants act as journalists, media agencies, or photographers rather than country diplomats. They cover committee debates, report on proceedings, and create content like blogs, editorials, and newspapers.",
      icon: "",
      focus: "press crops",
      image: press,
      alt: "World Health Organization"
    },
     {
      acronym: "unscw",
      fullForm: " UN Commission on the Status of Women",
      description: "The UN Commission on the Status of Women (CSW) is the principal global intergovernmental body dedicated exclusively to promoting gender equality, women’s rights, and empowerment. Established in 1946 as a functional commission of ECOSOC, it plays a leading role in setting global standards and monitoring progress",
      icon: "",
      focus: " UN Commission on the Status of Women",
      image: uncsw,
      alt: "World Health Organization"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            YDMUN Committees 2026
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our diverse committee structure with realistic representation and diplomatic challenges.
          </p>
          <div className="mt-6 inline-flex items-center bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-full font-medium">
            <span className="mr-2">🏛️</span>
            7 Dynamic Committees
          </div>
        </div>

        {/* Committees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {committees.map((committee, index) => (
            <div 
              key={committee.acronym}
              className="group bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Committee Image - No overlay */}
              <div className="relative w-full aspect-[16/9] overflow-hidden bg-gray-100">
                <img 
                  src={committee.image} 
                  alt={committee.alt}
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "https://via.placeholder.com/800x400?text=Committee+Image";
                  }}
                />
                {/* Committee name overlay - clean without colored overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 via-black/30 to-transparent">
                  <div className="flex items-center text-white">
                    <span className="text-3xl mr-3 drop-shadow-lg">{committee.icon}</span>
                    <div>
                      <h2 className="text-2xl font-bold drop-shadow-lg">{committee.acronym}</h2>
                      <p className="text-sm opacity-90 drop-shadow-md">{committee.fullForm}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Description */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                    <span className="mr-2 text-blue-600">📋</span> About the Committee
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                    {committee.description}
                  </p>
                </div>

                {/* Focus Area */}
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                    <span className="mr-2 text-purple-600">🎯</span> Primary Focus
                  </h3>
                  <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200">
                    <span className="text-sm font-medium text-gray-700">{committee.focus}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-blue-100 animate-fade-in">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 text-center">
              Committee Selection Process
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-4">
                <div className="text-4xl mb-4 text-blue-500">🎯</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Choose Your Interest</h3>
                <p className="text-gray-600">Select a committee that aligns with your interests - from global security to national politics.</p>
              </div>
              <div className="text-center p-4">
                <div className="text-4xl mb-4 text-purple-500">🏛️</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Realistic Simulation</h3>
                <p className="text-gray-600">Each committee follows real-world procedures and dynamics of their respective bodies.</p>
              </div>
              <div className="text-center p-4">
                <div className="text-4xl mb-4 text-green-500">🎓</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No Experience Required</h3>
                <p className="text-gray-600">Beginners and experienced delegates both will find suitable challenges in our committees.</p>
              </div>
            </div>
          </div>
        </div>

 

        {/* Registration CTA */}
        <div className="mt-12 text-center">
          <a
            href="/register"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Register for Your Preferred Committee
            <svg className="w-6 h-6 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>

      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        
        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
          opacity: 0;
        }
        
        /* Responsive adjustments */
        @media (max-width: 640px) {
          .text-4xl {
            font-size: 2rem;
          }
          
          .aspect-\[16\/9\] {
            aspect-ratio: 16/9;
          }
        }
        
        @media (min-width: 641px) and (max-width: 768px) {
          .aspect-\[16\/9\] {
            aspect-ratio: 16/9;
          }
        }
      `}</style>
    </div>
  );
};

export default Committees;