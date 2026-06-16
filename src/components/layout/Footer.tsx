export const Footer = () => {
  return (
    <footer className="mt-auto bg-[#E5E5E5] py-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between text-center md:text-left space-y-6 md:space-y-0">
        <div>
          <h2 className="text-xl font-black text-[var(--color-brand-orange)] mb-2">KSOME Campus Delivery</h2>
          <p className="text-xs text-gray-500">&copy; {new Date().getFullYear()} KSOME Campus Delivery - Bowen University</p>
        </div>
        
        <div className="flex space-x-6 text-xs text-gray-500 font-medium">
          <span className="hover:text-gray-900 transition-colors cursor-pointer">Contact Campus Support</span>
          <span className="hover:text-gray-900 transition-colors cursor-pointer">Terms of Service</span>
          <span className="hover:text-gray-900 transition-colors cursor-pointer">Privacy Policy</span>
          <span className="hover:text-gray-900 transition-colors cursor-pointer">Instagram</span>
          <span className="hover:text-gray-900 transition-colors cursor-pointer">Twitter</span>
        </div>
      </div>
    </footer>
  );
};
