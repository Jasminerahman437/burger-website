const Hero = () => {
  return (
    <section className="bg-orange-50 py-16">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
        
        
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Bite Into <span className="text-orange-600">Happiness</span>
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Juicy patties, melted cheese, and crispy perfection 
            crafted fresh for every craving.
          </p>

          <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition duration-300">
            Order Now
          </button>
        </div>

       
        <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
          <img
            src="https://img.freepik.com/premium-photo/grill-burger-realistic-3d-burgers-falling-air-grilled-meat-collection-ultra-realistic-icon-falling-flying-detailed-angle-view-food-photo-burger-composition_1028938-132510.jpg?w=1060"
            alt="Burger"
            className="w-80 md:w-96 rounded-2xl shadow-xl"
          />
        </div>

      </div>
    </section>
  );
};

export default Hero;