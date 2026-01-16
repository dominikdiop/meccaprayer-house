import { Link } from 'react-router-dom';
import head from "../assets/ChatGPT.png"

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src={head} alt='img' width={110} height={110}/>
            {/* <div className="text-3xl">🕌</div> */}
            <div>
              <h1 className="text-1xl font-bold bg-yellow-400">
                Mecca Prayer House
              </h1>
              <p className="text-sm text-gray-600">Accurate Prayer Times, And Praying For  <span className='bg-red-400'>NorthAmerica Muslims</span>.</p>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-yellow-600 font-medium transition-colors"
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className="text-gray-700 hover:text-yellow-600 font-medium transition-colors"
            >
              About Us
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;