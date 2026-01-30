import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';

export const Layout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-white">
            <Header />
            {/* Add padding-top to account for fixed header if needed, 
          but for transparency effect we might want it overlapping */}
            <main className="flex-grow">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};
