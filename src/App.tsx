/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { RostaPage } from './pages/RostaPage';
import { IikoPage } from './pages/IikoPage';
import { BankDetailsPage } from './pages/BankDetailsPage';
import { BitrixPage } from './pages/BitrixPage';
import { PageLoader } from './components/PageLoader';

function ScrollToHashElement() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  return null;
}

export default function App() {
  return (
    <Router>
      <PageLoader />
      <ScrollToHashElement />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/rosta" element={<RostaPage />} />
        <Route path="/iiko" element={<IikoPage />} />
        <Route path="/bitrix24" element={<BitrixPage />} />
        <Route path="/bank-details" element={<BankDetailsPage />} />
      </Routes>
    </Router>
  );
}
