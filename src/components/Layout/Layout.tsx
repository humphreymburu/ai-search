import Footer from "@unep/components/Footer";
import Header from "../Header/Header";
import React from "react";

type LayoutProps = {
    children: React.ReactNode
}

function Layout({ children }: LayoutProps) {
    return (
        <div className="w-full font-sans text-gray-900 relative">
            <Header />

            <main className="pt-14 md:pt-0 max-w-full lg:max-w-{1400px} xl:max-w-{1400px} container py-0 mx-0 md:mx-auto" >
                {children}
            </main>

            <Footer />
        </div>
    )
}

export default Layout;
