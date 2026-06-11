import Navbar from "../components/Navbar";

function About() {
  return (
    <>
      <Navbar />

      <div className="p-10">
        <h1 className="text-4xl font-bold mb-4">About Page</h1>

        <p>
          This is a React + Tailwind CSS frontend project.
        </p>
      </div>
    </>
  );
}

export default About;