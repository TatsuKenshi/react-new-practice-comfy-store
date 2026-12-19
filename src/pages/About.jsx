const About = () => {
  return (
    <>
      <div className="flex flex-wrap gap-2 sm:gap-x-6 items-center justify-center">
        <h1 className="text-4xl font-bold leading-none tracking-tight sm:text-6xl">
          We love
        </h1>
        <div className="stats bg-primary shadow">
          <div className="stat">
            <div className="stat-title text-primary-content text-4xl font-bold tracking-widest">
              comfy
            </div>
          </div>
        </div>
      </div>
      <p className="mt-6 text-lg leading-8 max-w-2xl mx-auto">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Id consectetur
        repellat fugit impedit ducimus illum, possimus vel! Laborum nisi
        perferendis quisquam sint accusamus voluptates dolor maxime assumenda
        saepe dicta, voluptatum aperiam facilis unde amet quasi fugiat modi,
        earum excepturi sequi!
      </p>
    </>
  );
};

export default About;
