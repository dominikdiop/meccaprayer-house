import { useState } from 'react';
import MapView from './MapView';
import { Coordinates, CalculationMethod, PrayerTimes } from 'adhan';
import MeccaLoading from './MeccaLoading';
import muslimData from './muslimData';

// Create the countries array from muslimData
const countries = Object.keys(muslimData).map(countryId => ({
  id: countryId,
  name: countryId === 'usa' ? 'United States' : 
        countryId === 'canada' ? 'Canada' : 
        'United Kingdom',
  description: countryId === 'usa' ? 'Prayer times across 50 states' :
               countryId === 'canada' ? 'Prayer times across provinces' :
               'Prayer times across UK regions',
  totalMuslims: muslimData[countryId].totalMuslims,
  totalMosques: muslimData[countryId].totalMosques,
  totalQuranicSchools: muslimData[countryId].totalQuranicSchools,
  states: muslimData[countryId].states
}));

// Function to calculate prayer times using Adhan library
const calculatePrayerTimes = (latitude, longitude, timezone) => {
  try {
    const coordinates = new Coordinates(latitude, longitude);
    const date = new Date();
    
    // Use North America calculation method (ISNA)
    const params = CalculationMethod.NorthAmerica();
    
    const prayerTimes = new PrayerTimes(coordinates, date, params);
    
    // Format the times to local timezone
    const formatTime = (date) => {
      return date.toLocaleTimeString('en-US', {
        timeZone: timezone,
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
    };
    
    return {
      fajr: formatTime(prayerTimes.fajr),
      sunrise: formatTime(prayerTimes.sunrise),
      dhuhr: formatTime(prayerTimes.dhuhr),
      asr: formatTime(prayerTimes.asr),
      maghrib: formatTime(prayerTimes.maghrib),
      isha: formatTime(prayerTimes.isha)
    };
  } catch (error) {
    console.error('Error calculating prayer times:', error);
    // Fallback to approximate times if calculation fails
    return getApproximateTimes(timezone);
  }
};

// Fallback function for approximate times
const getApproximateTimes = (timezone) => {
  // Adjust base times based on timezone
  const timezoneOffset = getTimezoneOffset(timezone);
  
  const formatTime = (hour, minute) => {
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minute.toString().padStart(2, '0')} ${period}`;
  };
  
  // Approximate prayer times
  return {
    fajr: formatTime(5 + timezoneOffset, 30),
    sunrise: formatTime(6 + timezoneOffset, 45),
    dhuhr: formatTime(13 + timezoneOffset, 15),
    asr: formatTime(16 + timezoneOffset, 30),
    maghrib: formatTime(19 + timezoneOffset, 15),
    isha: formatTime(20 + timezoneOffset, 45)
  };
};

const getTimezoneOffset = (timezone) => {
  const timezoneOffsetMap = {
    'America/New_York': 0,
    'America/Chicago': -1,
    'America/Denver': -2,
    'America/Los_Angeles': -3,
    'America/Anchorage': -4,
    'Pacific/Honolulu': -5,
    'America/Phoenix': -2,
    'America/Detroit': 0,
    'America/Indiana/Indianapolis': 0,
    'America/Boise': -2,
    'America/Toronto': 0,
    'America/Vancouver': -3,
    'America/Edmonton': -2,
    'America/Winnipeg': -1,
    'America/Halifax': 1,
    'America/St_Johns': 1.5,
    'America/Montreal': 0,
    'America/Regina': -1,
    'Europe/London': 0
  };
  
  return timezoneOffsetMap[timezone] || 0;
};

function CountrySelector() {
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedState, setSelectedState] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCountryClick = (country) => {
    setSelectedCountry(country);
    setSearchTerm('');
    setSelectedState(null);
    setPrayerTimes(null);
  };

  const handleStateClick = (country, state) => {
    if (selectedState && selectedState.state.name === state.name) {
      return;
    }
    
    setSelectedState({ country, state });
    setLoading(true);
    
    setTimeout(() => {
      const times = calculatePrayerTimes(state.lat, state.lng, state.timezone);
      setPrayerTimes(times);
      setLoading(false);
    }, 500);
  };

  const handleBackToStates = () => {
    setSelectedState(null);
    setPrayerTimes(null);
  };

  const handleBackToCountries = () => {
    setSelectedCountry(null);
    setSelectedState(null);
    setPrayerTimes(null);
  };

  const handleStateSelectFromMap = (stateName) => {
    if (selectedCountry && stateName) {
      const stateObj = selectedCountry.states.find(s => s.name === stateName);
      if (stateObj) {
        if (selectedState && selectedState.state.name === stateObj.name) {
          return;
        }
        
        setSelectedState({ country: selectedCountry, state: stateObj });
        setLoading(true);
        
        setTimeout(() => {
          const times = calculatePrayerTimes(stateObj.lat, stateObj.lng, stateObj.timezone);
          setPrayerTimes(times);
          setLoading(false);
        }, 500);
      }
    }
  };

  const filteredStates = selectedCountry 
    ? selectedCountry.states.filter(state => 
        state.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        state.code.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  // State Details View
  if (selectedState) {
    const { country, state } = selectedState;
    
    const getTimezoneLabel = (timezone) => {
      const labels = {
        'America/New_York': 'Eastern Time (ET)',
        'America/Chicago': 'Central Time (CT)',
        'America/Denver': 'Mountain Time (MT)',
        'America/Los_Angeles': 'Pacific Time (PT)',
        'America/Anchorage': 'Alaska Time (AKT)',
        'Pacific/Honolulu': 'Hawaii Time (HT)',
        'America/Phoenix': 'Mountain Time (MST)',
        'America/Detroit': 'Eastern Time (ET)',
        'America/Indiana/Indianapolis': 'Eastern Time (ET)',
        'America/Boise': 'Mountain Time (MT)',
        'America/Toronto': 'Eastern Time (ET)',
        'America/Vancouver': 'Pacific Time (PT)',
        'America/Edmonton': 'Mountain Time (MT)',
        'America/Winnipeg': 'Central Time (CT)',
        'America/Halifax': 'Atlantic Time (AT)',
        'America/St_Johns': 'Newfoundland Time (NT)',
        'America/Montreal': 'Eastern Time (ET)',
        'America/Regina': 'Central Time (CST)',
        'Europe/London': 'Greenwich Mean Time (GMT)'
      };
      return labels[timezone] || 'Local Time';
    };

    const timezoneLabel = getTimezoneLabel(state.timezone);

    return (
      <div className="w-full max-w-6xl mx-auto animate-fadeIn">
        <button 
          onClick={handleBackToStates}
          className="mb-6 text-yellow-600 hover:text-yellow-700 flex items-center text-lg"
        >
          ← Back to {country.name}
        </button>
        
        {/* Map Section */}
        <div className="mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  {state.name}, {country.id === 'usa' ? 'USA' : country.id === 'canada' ? 'Canada' : 'UK'}
                </h2>
                <p className="text-gray-600 mt-1">
                  Location Map • {timezoneLabel}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Coordinates</p>
                <p className="font-mono text-sm">{state.lat.toFixed(4)}, {state.lng.toFixed(4)}</p>
              </div>
            </div>
            
            {/* Fixed MapView with states prop */}
            <MapView 
              country={country.id} 
              state={state.name} 
              onStateSelect={handleStateSelectFromMap}
              states={selectedCountry.states}
            />
            
            <div className="mt-4 flex justify-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-yellow-600 rounded-full mr-2"></div>
                <span>🕌 Click on any state marker to view prayer times</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Prayer Times Section */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Today's Prayer Times</h3>
                <p className="text-gray-600">
                  {new Date().toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric',
                    timeZone: state.timezone
                  })}
                </p>
              </div>
              <div className="mt-2 md:mt-0">
                <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">
                  {timezoneLabel}
                </span>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="py-12">
              <MeccaLoading />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {prayerTimes && Object.entries(prayerTimes).map(([prayer, time]) => (
                  <div key={prayer} className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-xl p-4 prayer-card">
                    <div className="mb-3 text-center text-2xl">
                      {prayer === 'fajr' ? '🌅' : 
                       prayer === 'sunrise' ? '☀️' : 
                       prayer === 'dhuhr' ? '🕌' : 
                       prayer === 'asr' ? '☀️' : 
                       prayer === 'maghrib' ? '🌇' : 
                       '🌙'}
                    </div>
                    <h4 className="font-semibold text-center capitalize text-sm mb-1">
                      {prayer === 'asr' ? 'Asr' : 
                       prayer === 'dhuhr' ? 'Dhuhr' : 
                       prayer === 'maghrib' ? 'Maghrib' : 
                       prayer === 'isha' ? 'Isha' : 
                       prayer.charAt(0).toUpperCase() + prayer.slice(1)}
                    </h4>
                    <p className="text-xl font-bold text-center">{time}</p>
                    <p className="text-xs text-center opacity-90 mt-1">Local Time</p>
                  </div>
                ))}
              </div>

              {/* Additional Info */}
              <div className="mt-8 p-6 bg-yellow-50 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-4">Prayer Time Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Calculation Method</p>
                    <p className="font-medium">Islamic Society of North America (ISNA)</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Time Zone</p>
                    <p className="font-medium">{timezoneLabel}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">State Code</p>
                    <p className="font-medium">{state.code}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Coordinates</p>
                    <p className="font-mono text-sm">{state.lat.toFixed(4)}, {state.lng.toFixed(4)}</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-yellow-200">
                  <p className="text-sm text-gray-600">
                    Note: Prayer times are calculated based on astronomical formulas and may vary by a few minutes. 
                    Always consult your local mosque for exact prayer times.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
        
        {/* Muslim Community Information Section */}
        <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <span className="mr-3">🕌</span>
            Muslim Community Information
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 text-center shadow-md">
              <div className="text-3xl text-yellow-600 mb-2">👥</div>
              <p className="text-sm text-gray-500 mb-1">Muslim Population</p>
              <p className="text-2xl font-bold text-yellow-400">{state.muslimPopulation}</p>
              <p className="text-xs text-gray-400 mt-1">Approximate estimate</p>
            </div>
            <br/>
            <div className="bg-white rounded-xl p-6 text-center shadow-md">
              <div className="text-3xl text-yellow-600 mb-2">🕌</div>
              <p className="text-sm text-gray-500 mb-1">Mosques</p>
              <p className="text-2xl font-bold text-gray-900">{state.mosques}</p>
              <p className="text-xs text-gray-400 mt-1">Registered places of worship</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 text-center shadow-md">
              <div className="text-3xl text-yellow-600 mb-2">📚</div>
              <p className="text-sm text-gray-500 mb-1">Quranic Schools</p>
              <p className="text-2xl font-bold text-gray-900">{state.quranicSchools}</p>
              <p className="text-xs text-gray-400 mt-1">Islamic education centers</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 text-center shadow-md">
              <div className="text-3xl text-yellow-600 mb-2">📈</div>
              <p className="text-sm text-gray-500 mb-1">Community Size</p>
              <p className="text-xl font-bold text-gray-900">
                {state.muslimPopulation && parseInt(state.muslimPopulation.replace(/,/g, '')) > 100000 ? 'Large' : 
                 parseInt(state.muslimPopulation.replace(/,/g, '')) > 25000 ? 'Medium' : 'Small'}
              </p>
              <p className="text-xs text-gray-400 mt-1">Relative to country</p>
            </div>
          </div>
          
          {/* Major Mosques Section */}
          {state.majorMosques && state.majorMosques.length > 0 && (
            <div className="mb-8">
              <h4 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <span className="mr-2">⭐</span>
                Major Mosques & Islamic Centers
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {state.majorMosques.map((mosque, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 border border-yellow-200 hover:border-yellow-400 transition-colors">
                    <div className="flex items-start">
                      <div className="bg-yellow-100 p-2 rounded-lg mr-3">
                        <span className="text-yellow-600">🕌</span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{mosque}</p>
                        <p className="text-sm text-gray-500 mt-1">Islamic place of worship</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {/* Community Notes */}
          {state.notes && (
            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg">
              <div className="flex">
                <div className="mr-3 text-yellow-600">💡</div>
                <div>
                  <p className="font-medium text-gray-900 mb-1">Community Notes</p>
                  <p className="text-gray-700">{state.notes}</p>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* Country Summary */}
        <div className="p-6 bg-gradient-to-r from-yellow-600 to-yellow-700 text-white rounded-2xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h4 className="text-xl font-bold mb-2">{country.name} - Muslim Community Summary</h4>
              <p className="text-yellow-100">
                Total Muslims: {country.totalMuslims} • Mosques: {country.totalMosques} • Quranic Schools: {country.totalQuranicSchools}
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <span className="inline-block px-4 py-2 bg-white text-yellow-700 rounded-lg font-medium">
                {country.id === 'usa' ? 'USA' : country.id === 'canada' ? 'Canada' : 'UK'} • Islamic Community
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Select Your Country
        </h2>
        <p className="text-gray-600 text-lg">
          Click on a flag to view prayer times and Muslim community information
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-center gap-8 mb-12">
        {countries.map((country) => (
          <div
            key={country.id}
            className="flex flex-col items-center cursor-pointer"
            onClick={() => handleCountryClick(country)}
          >
            <div className="p-6 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow w-full max-w-xs">
              <div className="flex items-center justify-center mb-4">
                <div className="text-6xl">
                  {country.id === 'usa' ? '🇺🇸' : country.id === 'canada' ? '🇨🇦' : '🇬🇧'}
                </div>
              </div>
              
              <div className="text-center mb-4">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{country.name}</h3>
                <p className="text-gray-500 text-sm mb-3">{country.description}</p>
              </div>
              
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="text-center">
                  <p className="text-xl font-bold text-yellow-600">{country.totalMuslims}</p>
                  <p className="text-xs text-gray-500">Muslims</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-yellow-600">{country.totalMosques}</p>
                  <p className="text-xs text-gray-500">Mosques</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-yellow-600">{country.totalQuranicSchools}</p>
                  <p className="text-xs text-gray-500">Quranic Schools</p>
                </div>
              </div>
              
              <div className="text-center pt-3 border-t border-gray-100">
                <p className="text-sm text-gray-500">
                  {country.states.length} {country.id === 'usa' ? 'states' : country.id === 'canada' ? 'provinces' : 'regions'}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedCountry && (
        <div className="mt-12 p-8 bg-white rounded-2xl shadow-lg animate-fadeIn">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">
                {selectedCountry.name} - {selectedCountry.id === 'usa' ? 'States' : selectedCountry.id === 'canada' ? 'Provinces' : 'Regions'}
              </h3>
              <p className="text-gray-600 mt-2">
                Select a {selectedCountry.id === 'usa' ? 'state' : selectedCountry.id === 'canada' ? 'province' : 'region'} to view accurate prayer times and Muslim community data
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder={`Search ${selectedCountry.id === 'usa' ? 'states' : selectedCountry.id === 'canada' ? 'provinces' : 'regions'}...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent w-64"
                />
                <span className="absolute right-3 top-2.5 text-gray-400">🔍</span>
              </div>
              
              <button
                onClick={handleBackToCountries}
                className="px-4 py-2 text-gray-500 hover:text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                ✕ Change Country
              </button>
            </div>
          </div>

          {filteredStates.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filteredStates.map((state) => (
                <div
                  key={state.code}
                  onClick={() => handleStateClick(selectedCountry, state)}
                  className="p-4 border border-gray-200 rounded-xl hover:border-yellow-500 hover:bg-yellow-50 cursor-pointer transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 group-hover:text-yellow-700 truncate">
                        {state.name}
                      </h4>
                      <p className="text-sm text-gray-500">{state.code}</p>
                      <div className="flex items-center mt-1">
                        <span className="text-xs text-yellow-600 font-medium mr-2">
                          {state.muslimPopulation} Muslims
                        </span>
                        <span className="text-xs text-gray-400">
                          {state.mosques} 🕌
                        </span>
                      </div>
                    </div>
                    <div className="text-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity ml-2">
                      →
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-gray-400 truncate">
                    Click for prayer times & community data
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No {selectedCountry.id === 'usa' ? 'states' : selectedCountry.id === 'canada' ? 'provinces' : 'regions'} found matching "{searchTerm}"
              </p>
            </div>
          )}

          <div className="mt-6 text-sm text-gray-500 text-center">
            Showing {filteredStates.length} of {selectedCountry.states.length} {selectedCountry.id === 'usa' ? 'states' : selectedCountry.id === 'canada' ? 'provinces' : 'regions'}
            {searchTerm && ` matching "${searchTerm}"`}
          </div>
        </div>
      )}
    </div>
  );
}

export default CountrySelector;