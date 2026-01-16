function MeccaLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-8">
      {/* Simple Logo Display */}
      <div className="mb-12 animate-fadeIn">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-yellow-800 mb-2 tracking-wider">
            MECCA
          </h1>
          <div className="relative">
            {/* Cross between the words */}
            <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
              <div className="relative animate-pulse-slow">
                {/* Vertical beam */}
                <div className="w-2 h-8 bg-gradient-to-b from-yellow-500 to-yellow-700 rounded-full"></div>
                {/* Horizontal beam */}
                <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 w-6 h-2 bg-gradient-to-r from-yellow-500 to-yellow-700 rounded-full"></div>
              </div>
            </div>
            
            <h2 className="text-3xl font-semibold text-yellow-600 tracking-widest">
              PRAYER HOUSE
            </h2>
          </div>
        </div>
      </div>
      
      {/* Simple Loading Animation */}
      <div className="relative mb-12">
        {/* Clean Kaaba Silhouette */}
        <div className="relative w-32 h-32 mx-auto mb-8 animate-float">
          {/* Kaaba */}
          <div className="w-20 h-20 bg-gradient-to-br from-yellow-700 to-yellow-900 rounded-lg mx-auto shadow-xl relative">
            {/* Kaaba door */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-3 h-10 bg-yellow-950 rounded-t-md"></div>
            
            {/* Gold trim */}
            <div className="absolute top-2 left-2 right-2 h-1 bg-yellow-300 rounded-full"></div>
            <div className="absolute bottom-2 left-2 right-2 h-1 bg-yellow-300 rounded-full"></div>
          </div>
          
          {/* Simple Cross in front */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse">
            <div className="relative">
              <div className="w-2 h-16 bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-full"></div>
              <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 w-12 h-2 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full"></div>
            </div>
          </div>
        </div>
        
        {/* Spinning Prayer Beads */}
        <div className="relative w-16 h-16 mx-auto">
          <div className="absolute inset-0 border-2 border-yellow-200 border-t-yellow-600 rounded-full animate-spin-slow"></div>
          <div className="absolute inset-3 border border-yellow-300/30 rounded-full animate-spin-slow" style={{animationDirection: 'reverse'}}></div>
          
          {/* Center prayer symbol */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 bg-gradient-to-br from-yellow-500 to-yellow-700 rounded-full flex items-center justify-center shadow-md">
              <span className="text-white text-sm font-bold">✝</span>
            </div>
          </div>
          
          {/* Orbiting beads */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-spin-slow">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          </div>
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 animate-spin-slow">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          </div>
          <div className="absolute left-0 top-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-spin-slow">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          </div>
          <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 animate-spin-slow">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          </div>
        </div>
      </div>
      
      {/* Loading Text */}
      <div className="text-center mb-8 animate-fadeIn">
        <p className="text-xl text-yellow-700 font-medium mb-2">
          Loading Prayer Times
        </p>
        <p className="text-sm text-yellow-500">
          Preparing accurate schedules for your location...
        </p>
      </div>
      
      {/* Simple Progress Indicator */}
      <div className="w-64 mb-8 animate-fadeIn">
        {/* Progress bar */}
        <div className="w-full h-2 bg-yellow-100 rounded-full overflow-hidden mb-2">
          <div className="h-full bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full animate-progress"></div>
        </div>
        
        {/* Progress dots */}
        <div className="flex justify-between px-2">
          {[1, 2, 3, 4, 5].map((step) => (
            <div key={step} className="flex flex-col items-center">
              <div 
                className={`w-2 h-2 rounded-full ${step <= 3 ? 'bg-yellow-500' : 'bg-yellow-200'} animate-pulse`}
                style={{animationDelay: `${step * 0.2}s`}}
              ></div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Simple Faith Symbols */}
      <div className="flex space-x-6 mb-6 animate-fadeIn">
        <span className="text-xl text-yellow-500 animate-pulse-slow">🕌</span>
        <span className="text-xl text-yellow-500 animate-pulse-slow" style={{animationDelay: '0.1s'}}>✝️</span>
        <span className="text-xl text-yellow-500 animate-pulse-slow" style={{animationDelay: '0.2s'}}>🙏</span>
        <span className="text-xl text-yellow-500 animate-pulse-slow" style={{animationDelay: '0.3s'}}>🕯️</span>
        <span className="text-xl text-yellow-500 animate-pulse-slow" style={{animationDelay: '0.4s'}}>☪️</span>
      </div>
      
      {/* Bible Verse - Simple */}
      <div className="text-center animate-fadeIn max-w-md">
        <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-100">
          <p className="text-sm text-yellow-700 font-medium">
            "Go and make disciples of all nations..."
          </p>
          <p className="text-xs text-yellow-500 mt-1">
            Matthew 28:19
          </p>
        </div>
      </div>
    </div>
  );
}

export default MeccaLoading;