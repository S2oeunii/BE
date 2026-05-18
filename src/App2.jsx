import React from "react";
import ReactDOM from "react-dom";
import { Link, HashRouter as Router, Route } from "react-router-dom";

const IndexPage = () => {
    return <h3>Home Page</h3>;
};

const ProjectPage = () => {
    return <h3>About Page</h3>;
};

function App() {
    return (
        <section className="App">
            <Router>
                <Link to="/">Home</Link>
                <Link to="/Project">Project</Link>
                <Route exact path="/" component={IndexPage} />
                <Route exact path="/Project" component={ProjectPage} />
            </Router>
        </section>
    );
}

const rootElement = document.getElementById("root");
ReactDOM.render(<App />, rootElement);

export default App;