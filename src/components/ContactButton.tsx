

export const ContactButton = () => {
  return (
    <button 
      className="rounded-full px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base font-medium uppercase tracking-widest text-white border-2 border-white/40 hover:border-white transition-all duration-300 hover:scale-105 active:scale-95" 
      style={{
        background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow: '0px 4px 15px rgba(181, 1, 167, 0.4)'
      }}
    >
      Contact Me
    </button>
  );
};
