import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

function Nursery() {
    return (
        <>
            <Navbar />
            
            <div className="super-section">
                <div className="super-overlay">
                    <h1 data-aos="fade-right">Nursery Section</h1>
                    <p data-aos="fade-left">Fees Structure & Requirements</p>
                </div>
            </div>

            <div className="container fees-container my-5">
                <h2 className="section-title">NURSERY FEES STRUCTURE</h2>

                <div className="section-divider">
                    <h3 className="subsection-title">School Fees</h3>
                    <table className="fees-table">
                        <thead>
                            <tr>
                                <th>Class</th>
                                <th>Term 1</th>
                                <th>Term 2</th>
                                <th>Term 3</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className="fee-type">Baby Class</td>
                                <td className="amount">450,000 UGX</td>
                                <td className="amount">450,000 UGX</td>
                                <td className="amount">450,000 UGX</td>
                            </tr>
                            <tr>
                                <td className="fee-type">Middle Class</td>
                                <td className="amount">450,000 UGX</td>
                                <td className="amount">450,000 UGX</td>
                                <td className="amount">450,000 UGX</td>
                            </tr>
                            <tr>
                                <td className="fee-type">Top Class</td>
                                <td className="amount">450,000 UGX</td>
                                <td className="amount">450,000 UGX</td>
                                <td className="amount">450,000 UGX</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div className="requirements-list">
                    <h3>Admission Requirements</h3>
                    <ul>
                        <li>Birth Certificate (Original & Photocopy)</li>
                        <li>Immunization Card</li>
                        <li>2 Passport Photos</li>
                        <li>Parent/Guardian ID Copy</li>
                    </ul>
                </div>

                <div className="note-section">
                    <h3>Important Notes</h3>
                    <p>• Fees are payable at the beginning of each term</p>
                    <p>• Fees include meals and learning materials</p>
                    <p>• Transport is available at an additional cost</p>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default Nursery;