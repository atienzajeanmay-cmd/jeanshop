import React, { useRef } from 'react';
import './App.css';

import Header from './components/Header';
import Hero from './components/Hero';
import Collections from './components/Collections';
import Products from './components/Products';
import DealOfWeek from './components/DealOfWeek';
import Features from './components/Features';
import PromoFooter from './components/PromoFooter';

function App() {
    const productsRef = useRef(null);
    const collectionsRef = useRef(null);
    const dealRef = useRef(null);
    const footerRef = useRef(null);
    const topRef = useRef(null);

    function scrollTo(section) {
        let ref = topRef;
        if (section === 'products') ref = productsRef;
        if (section === 'collections') ref = collectionsRef;
        if (section === 'deal') ref = dealRef;
        if (section === 'footer') ref = footerRef;
        if (ref.current) ref.current.scrollIntoView({ behavior: 'smooth' });
    }

    return ( <
        div className = "App"
        ref = { topRef } >
        <
        Header onNavigate = { scrollTo }
        /> <
        main >
        <
        Hero onShopNow = {
            () => scrollTo('products') }
        /> <
        div ref = { collectionsRef } >
        <
        Collections onShop = {
            () => scrollTo('products') }
        /> <
        /div> <
        Products ref = { productsRef }
        /> <
        div ref = { dealRef } >
        <
        DealOfWeek onShopDeal = {
            () => scrollTo('products') }
        /> <
        /div> <
        Features / >
        <
        div ref = { footerRef } >
        <
        PromoFooter onSubscribe = { email => console.log('subscribed', email) }
        /> <
        /div> <
        /main> <
        /div>
    );
}

export default App;
