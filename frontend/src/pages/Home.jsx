import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import HowItWorks from '../components/HowItWorks'
import UploadSection from '../components/UploadSection'
import Statistics from '../components/Statistics'
import Footer from '../components/Footer'

const Home = () => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
            <Navbar />
            <Hero />
            <Features />
            <HowItWorks />
            <UploadSection />
            <Statistics />
            <Footer />
        </div>
    )
}

export default Home
