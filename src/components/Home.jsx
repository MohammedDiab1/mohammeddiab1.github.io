import React from 'react';
import Hero from './Hero';
import About from './About';
import Projects from './Projects';
import OpenSource from './OpenSource';
import Videos from './Videos';
import Talks from './Talks';
import Contact from './Contact';

const Home = () => {
    return (
        <>
            <Hero />
            <About />
            <Projects />
            <OpenSource />
            <Videos />
            <Talks />
            <Contact />
        </>
    );
};

export default Home;
