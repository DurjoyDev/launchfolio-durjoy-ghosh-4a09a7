"use client";

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold tracking-widest uppercase mb-4 block" style={{color:"#a3a3a3"}}>Visual</span>
          <h2 className="text-4xl font-bold text-white">Gallery</h2>
        </div>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          
    <div key={0} className="break-inside-avoid mb-6 rounded-2xl overflow-hidden border border-white/10 group relative">
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781121749/launchfolio/user-pic/jhjq0hp7q4i25uh3z2qj.jpg" alt="My Pookie" className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
      
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <p className="text-white text-sm">My Pookie</p>
      </div>
    </div>

    <div key={1} className="break-inside-avoid mb-6 rounded-2xl overflow-hidden border border-white/10 group relative">
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781121766/launchfolio/user-pic/rvsg7uvpa6b2ows2ncet.jpg" alt="My Billu" className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
      
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <p className="text-white text-sm">My Billu</p>
      </div>
    </div>

    <div key={2} className="break-inside-avoid mb-6 rounded-2xl overflow-hidden border border-white/10 group relative">
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781121918/launchfolio/user-pic/uua7jkoqc7tefrxmarg0.jpg" alt="My Samba" className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
      
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <p className="text-white text-sm">My Samba</p>
      </div>
    </div>

    <div key={3} className="break-inside-avoid mb-6 rounded-2xl overflow-hidden border border-white/10 group relative">
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781121936/launchfolio/user-pic/ebcp49ty7fh9xv5dpyie.jpg" alt="Here is Jhony" className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
      
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <p className="text-white text-sm">Here is Jhony</p>
      </div>
    </div>

    <div key={4} className="break-inside-avoid mb-6 rounded-2xl overflow-hidden border border-white/10 group relative">
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781121955/launchfolio/user-pic/xahacnym8rnl4yprasxx.jpg" alt="I love tree" className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
      
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <p className="text-white text-sm">I love tree</p>
      </div>
    </div>

    <div key={5} className="break-inside-avoid mb-6 rounded-2xl overflow-hidden border border-white/10 group relative">
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781121970/launchfolio/user-pic/rkjwp1qiyzy98w2h8vvs.jpg" alt="Tree in my home" className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
      
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <p className="text-white text-sm">Tree in my home</p>
      </div>
    </div>
        </div>
      </div>
    </section>
  );
}