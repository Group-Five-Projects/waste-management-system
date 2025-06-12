'use client';

import React, { useState } from 'react';
import Image from 'next/image';

// Type definitions
interface NavigationData {
  name?: string;
  email?: string;
  password?: string;
  accountType?: string;
  location?: string;
  priceRate?: {
    highest: string;
    lowest: string;
  };
  workingHours?: {
    start: string;
    end: string;
  };
  wasteType?: string;
}

interface NavigateFunction {
  (screen: string, data?: NavigationData): void;
}

type RegistrationData = NavigationData;

// Main App component
function AuthenticationApp() {
  // State to manage the current screen
  const [currentScreen, setCurrentScreen] = useState<string>('login');
  // State to store user registration data temporarily
  const [registrationData, setRegistrationData] = useState<RegistrationData>({});

  // Function to navigate between screens
  const navigateTo: NavigateFunction = (
    screen: string,
    data: NavigationData = {}
  ) => {
    setRegistrationData((prevData) => ({ ...prevData, ...data }));
    setCurrentScreen(screen);
  };

  // Render the appropriate screen based on currentScreen state
  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <Login navigateTo={navigateTo} />;
      case 'register':
        return <Register navigateTo={navigateTo} />;
      case 'trashCollectorDetails':
        return (
          <TrashCollectorDetails
            navigateTo={navigateTo}
            registrationData={registrationData}
          />
        );
      case 'success':
        return <Success navigateTo={navigateTo} />;
      default:
        return <Login navigateTo={navigateTo} />;
    }
  };

  return (
    // Ensure the main container allows for scrolling if content overflows
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4 font-sans overflow-y-auto">
      {renderScreen()}
    </div>
  );
}

// Login Screen Component
interface LoginProps {
  navigateTo: NavigateFunction;
}

function Login({ navigateTo }: LoginProps) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md my-auto">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Sign In
      </h2>
      <div className="mb-4">
        <label
          htmlFor="email"
          className="block text-gray-700 text-sm font-semibold mb-2"
        >
          Email
        </label>
        <input
          type="email"
          id="email"
          className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500"
          placeholder="john.luck@example.com"
        />
      </div>
      <div className="mb-6">
        <label
          htmlFor="password"
          className="block text-gray-700 text-sm font-semibold mb-2"
        >
          Password
        </label>
        <input
          type="password"
          id="password"
          className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500"
          placeholder="••••••••"
        />
      </div>
      <button
        onClick={() => {
          /* Simulate login, not implemented for this flow */
        }}
        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl focus:outline-none focus:shadow-outline transition duration-200"
      >
        Sign In
      </button>
      <p className="text-center text-gray-600 text-sm mt-4">
        I&apos;m a new user.{' '}
        <button
          onClick={() => navigateTo('register')}
          className="text-emerald-500 hover:text-emerald-600 font-bold focus:outline-none"
        >
          Register
        </button>
      </p>
    </div>
  );
}

// Register Screen Component
interface RegisterProps {
  navigateTo: NavigateFunction;
}

function Register({ navigateTo }: RegisterProps) {
  const [accountType, setAccountType] = useState<string>('Resident');
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const handleRegister = () => {
    // Basic validation
    if (!name || !email || !password) {
      console.log('Please fill in all fields.');
      return;
    }

    const userData = {
      name,
      email,
      accountType,
    };

    console.log('Simulating user registration:', userData);

    if (accountType === 'Resident') {
      navigateTo('success');
    } else {
      // Trash Collector
      navigateTo('trashCollectorDetails', {
        name,
        email,
        password,
        accountType,
      });
    }
  };

  return (
    // Added my-auto to center vertically if content is short, and ensure scrolling if long
    <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md my-auto">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Register
      </h2>
      <div className="mb-4">
        <label
          htmlFor="name"
          className="block text-gray-700 text-sm font-semibold mb-2"
        >
          Name
        </label>
        <input
          type="text"
          id="name"
          className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500"
          placeholder="Johnluck"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="email"
          className="block text-gray-700 text-sm font-semibold mb-2"
        >
          Email
        </label>
        <input
          type="email"
          id="email"
          className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500"
          placeholder="john.luck@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="mb-4">
        <label
          htmlFor="password"
          className="block text-gray-700 text-sm font-semibold mb-2"
        >
          Password
        </label>
        <input
          type="password"
          id="password"
          className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <div className="mb-6">
        <label
          htmlFor="accountType"
          className="block text-gray-700 text-sm font-semibold mb-2"
        >
          Account type
        </label>
        <div className="relative">
          <select
            id="accountType"
            className="block appearance-none w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-8 rounded-xl leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            value={accountType}
            onChange={(e) => setAccountType(e.target.value)}
          >
            <option>Resident</option>
            <option>Trash Collector</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
            <svg
              className="fill-current h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
            >
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
            </svg>
          </div>
        </div>
      </div>
      <button
        onClick={handleRegister}
        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl focus:outline-none focus:shadow-outline transition duration-200"
      >
        {accountType === 'Resident' ? 'Register' : 'Next'}
      </button>
      <p className="text-center text-gray-600 text-sm mt-4">
        Already have an account?{' '}
        <button
          onClick={() => navigateTo('login')}
          className="text-emerald-500 hover:text-emerald-600 font-bold focus:outline-none"
        >
          Sign In
        </button>
      </p>
    </div>
  );
}

// Trash Collector Details Screen Component
interface TrashCollectorDetailsProps {
  navigateTo: NavigateFunction;
  registrationData: RegistrationData;
}

function TrashCollectorDetails({
  navigateTo,
  registrationData,
}: TrashCollectorDetailsProps) {
  const [location, setLocation] = useState<string>('Kitchen corners, Malingo');
  const [priceRateHighest, setPriceRateHighest] = useState<string>('');
  const [priceRateLowest, setPriceRateLowest] = useState<string>('');
  const [workingHoursStart, setWorkingHoursStart] = useState<string>('');
  const [workingHoursEnd, setWorkingHoursEnd] = useState<string>('');
  const [wasteType, setWasteType] = useState<string>('Electronics');

  const handleWasteTypeChange = (type: string) => {
    setWasteType(type);
  };

  const handleFinalRegister = () => {
    // Basic validation for trash collector details
    if (
      !location ||
      !priceRateHighest ||
      !priceRateLowest ||
      !workingHoursStart ||
      !workingHoursEnd ||
      !wasteType
    ) {
      console.log('Please fill in all trash collector details.');
      return;
    }

    const trashCollectorData = {
      ...registrationData,
      location,
      priceRate: {
        highest: priceRateHighest,
        lowest: priceRateLowest,
      },
      workingHours: {
        start: workingHoursStart,
        end: workingHoursEnd,
      },
      wasteType,
    };

    console.log('Simulating trash collector registration:', trashCollectorData);
    navigateTo('success');
  };

  return (
    // Ensured container explicitly allows for scrolling if content is long
    <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md my-auto flex flex-col overflow-y-auto max-h-[90vh]">
      <div className="flex items-center mb-6">
        <button
          onClick={() => navigateTo('register')}
          className="text-gray-600 hover:text-gray-800 mr-4"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            ></path>
          </svg>
        </button>
        <h2 className="text-3xl font-bold text-gray-800">
          Continue Registration
        </h2>
      </div>
      <div className="mb-4">
        <label
          htmlFor="location"
          className="block text-gray-700 text-sm font-semibold mb-2"
        >
          Location
        </label>
        <p className="text-gray-600 text-xs mt-1">
          Our system automatically detects your location, you can manually edit
          if it&apos;s not correct.
        </p>
        <br />
        <div className="relative">
          <input
            type="text"
            id="location"
            className="shadow appearance-none border border-gray-300 rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500 pr-10"
            placeholder="Kitchen corners, Malingo"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          {/* Edit icon for location */}
          <div className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-700">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.232z"
              ></path>
            </svg>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-semibold mb-2">
          Price rate
        </label>
        <p className="text-gray-600 text-xs mb-2">
          Input your highest and lowest price for collecting trash
        </p>
        <div className="flex space-x-2 items-center">
          <input
            type="number"
            className="shadow appearance-none border border-gray-300 rounded-xl w-1/2 py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="Highest price"
            value={priceRateHighest}
            onChange={(e) => setPriceRateHighest(e.target.value)}
          />
          <span className="text-gray-700 font-semibold">XAF</span>
          <input
            type="number"
            className="shadow appearance-none border border-gray-300 rounded-xl w-1/2 py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="Lowest price"
            value={priceRateLowest}
            onChange={(e) => setPriceRateLowest(e.target.value)}
          />
          <span className="text-gray-700 font-semibold">XAF</span>
        </div>
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-semibold mb-2">
          Working hours
        </label>
        <p className="text-gray-600 text-xs mb-2">
          Input your working hours for collecting trash
        </p>
        <div className="flex space-x-2 items-center">
          <input
            type="time"
            className="shadow appearance-none border border-gray-300 rounded-xl w-1/2 py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="Start time"
            value={workingHoursStart}
            onChange={(e) => setWorkingHoursStart(e.target.value)}
          />
          <span className="text-gray-700 font-semibold">to</span>
          <input
            type="time"
            className="shadow appearance-none border border-gray-300 rounded-xl w-1/2 py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500"
            placeholder="End time"
            value={workingHoursEnd}
            onChange={(e) => setWorkingHoursEnd(e.target.value)}
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-gray-700 text-sm font-semibold mb-2">
          Waste type
        </label>
        <p className="text-gray-600 text-xs mb-2">
          Select the type of waste you collect
        </p>
        {/* Updated waste type options with icons and correct styling for radio buttons */}
        {[
          { type: 'Electronics', icon: '🔋' },
          { type: 'Plastic', icon: '🧴' },
          { type: 'Organic', icon: '🍂' },
        ].map((item) => (
          <div key={item.type} className="flex items-center mb-2">
            <input
              type="radio"
              id={`waste-${item.type}`}
              name="wasteType"
              className="hidden" // Hide default radio button
              checked={wasteType === item.type}
              onChange={() => handleWasteTypeChange(item.type)}
            />
            <label
              htmlFor={`waste-${item.type}`}
              className="flex items-center cursor-pointer w-full py-2 px-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition duration-150 ease-in-out"
            >
              <span className="text-2xl mr-3">{item.icon}</span> {/* Icon */}
              <span className="text-gray-700 flex-grow">{item.type}</span>
              {/* Custom radio button visual with green fill when selected */}
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center
                ${
                  wasteType === item.type
                    ? 'border-emerald-500 bg-emerald-500'
                    : 'border-gray-300 bg-white'
                }`}
              >
                {wasteType === item.type && (
                  <div className="w-2.5 h-2.5 rounded-full bg-white"></div> // Smaller white circle for selected state
                )}
              </div>
            </label>
          </div>
        ))}
      </div>

      <button
        onClick={handleFinalRegister}
        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl focus:outline-none focus:shadow-outline transition duration-200"
      >
        Register
      </button>
    </div>
  );
}

// Success Screen Component
interface SuccessProps {
  navigateTo: NavigateFunction;
}

function Success({ navigateTo }: SuccessProps) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md text-center my-auto">
      <div className="mb-6 flex justify-center">
        <Image
          src="/assets/images/undraw_completing_gsf8 1.png"
          alt="Success Illustration"
          width={192}
          height={192}
          className="object-contain"
          priority
        />
      </div>
      <h2 className="text-3xl font-bold mb-4 text-gray-800">Success!</h2>
      <p className="text-gray-600 mb-6">
        Congratulations! You have been successfully registered.
      </p>
      <button
        onClick={() => navigateTo('login')}
        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl focus:outline-none focus:shadow-outline transition duration-200"
      >
        Continue
      </button>
    </div>
  );
}

export default AuthenticationApp;