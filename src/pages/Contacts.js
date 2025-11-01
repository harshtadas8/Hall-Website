import React from 'react';

const Contacts = () => {
  return (
    <div className="min-h-screen p-10 mt-20 animate-fadeIn">
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-6">
      <h1 className="text-3xl font-bold text-red-600 text-center mb-8">EMERGENCY CONTACTS</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Side - Emergency Contacts */}
        <div>
          <h2 className="text-2xl font-semibold text-yellow-600 mb-4">Emergency Services</h2>
          <table className="min-w-full bg-white border border-gray-300 rounded-lg">
            <tbody>
              <tr className="border-b hover:bg-gray-100 transition duration-300">
                <td className="p-4 font-semibold">Security Control Room</td>
                <td className="p-4">
                  <ul>
                    <li>0322282751</li>
                    <li>0322281001</li>
                    <li>0322281004</li>
                  </ul>
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-100 transition duration-300">
                <td className="p-4 font-semibold">Quick Response Room</td>
                <td className="p-4">
                  <ul>
                    <li>0322281002</li>
                    <li>0322281003</li>
                  </ul>
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-100 transition duration-300">
                <td className="p-4 font-semibold">Fire Emergency</td>
                <td className="p-4">0322255709</td>
              </tr>
              <tr className="border-b hover:bg-gray-100 transition duration-300">
                <td className="p-4 font-semibold">Medical Emergency (B.C. Roy Help Desk)</td>
                <td className="p-4">
                  <ul>
                    <li>0322281008</li>
                    <li>0322282632</li>
                  </ul>
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-100 transition duration-300">
                <td className="p-4 font-semibold">Local Police (Hijli Town Outpost)</td>
                <td className="p-4">0322288060</td>
              </tr>
              <tr className="border-b hover:bg-gray-100 transition duration-300">
                <td className="p-4 font-semibold">IIT KGP Security Officer</td>
                <td className="p-4">9434386647</td>
              </tr>
              <tr className="border-b hover:bg-gray-100 transition duration-300">
                <td className="p-4 font-semibold">24*7 Women Helpline Number</td>
                <td className="p-4">0322281010</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Right Side - Meghnad Saha Hall Contacts */}
        <div>
          <h2 className="text-2xl font-semibold text-yellow-600 mb-4">Meghnad Saha Hall</h2>
          <table className="min-w-full bg-white border border-gray-300 rounded-lg">
            <tbody>
              <tr className="border-b hover:bg-gray-100 transition duration-300">
                <td className="p-4 font-semibold">Warden: Prof. B. M. Manoj</td>
                <td className="p-4">Mob: 9800106319</td>
              </tr>
              <tr className="border-b hover:bg-gray-100 transition duration-300">
                <td className="p-4 font-semibold">Asst. Warden: Prof. Vikas Thakur</td>
                <td className="p-4">Mob: 9418462669</td>
              </tr>
              <tr className="border-b hover:bg-gray-100 transition duration-300">
                <td className="p-4 font-semibold">Asst. Warden: Prof. K. L. Vasudev</td>
                <td className="p-4">Mob: 8939162823</td>
              </tr>
              <tr className="border-b hover:bg-gray-100 transition duration-300">
                <td className="p-4 font-semibold">Manager: S. P. Sardar</td>
                <td className="p-4">Mob: 9434931486</td>
              </tr>
              <tr className="border-b hover:bg-gray-100 transition duration-300">
                <td className="p-4 font-semibold">Office Staff: Naginder Singh</td>
                <td className="p-4">Mob: 7501378234</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-2">Internal Complaints Committee (ICC)</h2>
          <p>
            Email: <a href="mailto:icc@iitkgp.ac.in" className="text-blue-600">icc@iitkgp.ac.in</a>
          </p>
          <p>Chairperson: 9434020801</p>
        </div>
        {/* New Section - Visiting Doctors at B.C. Roy Technology Hospital */}
        <div className="mt-10 animate-fadeIn">
          <h2 className="text-2xl font-semibold text-yellow-600 mb-4">Visiting Doctors at B.C. Roy Technology Hospital</h2>
          <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-300 rounded-lg">
            <thead>
              <tr>
                <th className="p-4 font-semibold">Clinic</th>
                <th className="p-4 font-semibold">Name of the Consultant</th>
                <th className="p-4 font-semibold">Days</th>
                <th className="p-4 font-semibold">Timings</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-4">Gynaecology & Obstetrics</td>
                <td className="p-4">Dr. Hari Charayan Ray</td>
                <td className="p-4">Mon, Fri</td>
                <td className="p-4">5 PM - 7 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Gynaecology & Obstetrics</td>
                <td className="p-4">Dr. Parwati Patanik</td>
                <td className="p-4">Wed, Sat</td>
                <td className="p-4">5 PM - 7 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Medicine</td>
                <td className="p-4">Dr. Atis Basak</td>
                <td className="p-4">Mon, Wed, Fri, Sat</td>
                <td className="p-4">5 PM - 7 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Medicine</td>
                <td className="p-4">Dr. Supriyo Pramanik</td>
                <td className="p-4">Saturday</td>
                <td className="p-4">11 AM - 1 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Psychiatrist</td>
                <td className="p-4">Dr. Sarbesh Sengupta</td>
                <td className="p-4">Mon, Wed</td>
                <td className="p-4">6 PM - 8 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Psychiatrist</td>
                <td className="p-4">Dr. Debabrata Majumder</td>
                <td className="p-4">Friday</td>
                <td className="p-4">6 PM - 8 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Psychiatrist</td>
                <td className="p-4">Dr. Debabrata Majumder</td>
                <td className="p-4">Saturday</td>
                <td className="p-4">4 PM - 6 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Paediatrics</td>
                <td className="p-4">Dr. Mahasweta Choudhuri</td>
                <td className="p-4">Mon, Tue, Wed</td>
                <td className="p-4">5 PM - 7 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Paediatrics</td>
                <td className="p-4">Dr. Mahasweta Choudhuri</td>
                <td className="p-4">Friday</td>
                <td className="p-4">10:30 AM - 12:30 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Paediatrics</td>
                <td className="p-4">Dr. Dipanjan Nandi</td>
                <td className="p-4">Thursday</td>
                <td className="p-4">4 PM - 6 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Dermatologist</td>
                <td className="p-4">Dr. Archana Saha</td>
                <td className="p-4">Monday</td>
                <td className="p-4">4 PM - 6 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Dermatologist</td>
                <td className="p-4">Dr. Archana Saha</td>
                <td className="p-4">Wednesday</td>
                <td className="p-4">4 PM - 7 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Dermatologist</td>
                <td className="p-4">Dr. Archana Saha</td>
                <td className="p-4">Saturday</td>
                <td className="p-4">10 AM - 1 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Surgeon</td>
                <td className="p-4">Dr. Monajit Mandal</td>
                <td className="p-4">Tuesday, Thursday</td>
                <td className="p-4">5 PM - 7 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Ophthalmologist</td>
                <td className="p-4">Dr. Roma Basumati</td>
                <td className="p-4">Thursday</td>
                <td className="p-4">4 PM - 7 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Ophthalmologist</td>
                <td className="p-4">Dr. Roma Basumati</td>
                <td className="p-4">Friday</td>
                <td className="p-4">5 PM - 7 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Ophthalmologist</td>
                <td className="p-4">Dr. Deepshikha Singh</td>
                <td className="p-4">Tue, Wed</td>
                <td className="p-4">4 PM - 7 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">ENT</td>
                <td className="p-4">Dr. Sanjay Kr Gupta</td>
                <td className="p-4">Friday</td>
                <td className="p-4">10 AM - 4 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Pathology</td>
                <td className="p-4">Dr. A.K. Maity</td>
                <td className="p-4">Thursday</td>
                <td className="p-4">4 PM - 7 PM</td>
              </tr>
              <tr className="border-b">
                <td className="p-4">Public Health</td>
                <td className="p-4">Dr. Balaram Sahoo</td>
                <td className="p-4">Mon, Wed, Thurs, Fri</td>
                <td className="p-4">Evening</td>
              </tr>
            </tbody>
          </table>
          </div>
        </div>

        {/* Footer Section */}

      </div>
    </div>
  );
};

export default Contacts;
