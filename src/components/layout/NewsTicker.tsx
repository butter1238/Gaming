import { Mic } from 'lucide-react';

const NewsTicker = () => {
  return (
    <div className="bg-[#2c3e50] text-white flex items-center text-sm h-8 overflow-hidden">
      <div className="bg-gray-700 p-2 h-full flex items-center gap-2 border-r border-gray-500 flex-shrink-0">
        <Mic size={16} />
        <span>News</span>
      </div>
      <div className="flex-1 whitespace-nowrap">
        <p className="inline-block animate-marquee pl-8">
          Welcome to Laser247 Clone. This is a demo site. All odds are for display purposes only.
        </p>
      </div>
    </div>
  );
};

export default NewsTicker;
