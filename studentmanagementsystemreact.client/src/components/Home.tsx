const Home: React.FC = () => {
    return (
        <div className="container">
            <div className="card text-center mt-5 p-4">
                <div className="d-flex justify-content-center">
                    <img src="/src/assets/a.jpeg" alt="Logo" style={{ width: "600px" }}/>
                </div>
                <h1 className="mt-4">Welcome To React Application</h1>
                <p>Web application built with React and Core Web API.</p>
            </div>
        </div>
    );
};
export default Home;
