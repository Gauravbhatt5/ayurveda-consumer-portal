import bgImg from '../assets/Images/image1.png';

function Home() {
    return (
        <div
            className="w-full h-screen flex flex-col items-center justify-center bg-center bg-no-repeat bg-cover"
            style={{ backgroundImage: `url(${bgImg})` }}
        >
            <h1 className="text-4xl font-bold text-green-800 mb-4">Welcome to Amrutam</h1>
            <p className="text-green-700 text-lg">Your trusted source for Ayurveda wellness.</p>
        </div>
    );
}

export default Home;
