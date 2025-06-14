// app/authentication/page.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useAuth } from '@/lib/contexts/AuthContext';
import { useRouter } from 'next/navigation';

interface NavigationData {
  name?: string;
  email?: string;
  password?: string;
  accountType?: 'Resident' | 'Trash Collector';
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

function AuthenticationApp() {
  const [currentScreen, setCurrentScreen] = useState<string>('login');
  const [registrationData, setRegistrationData] = useState<RegistrationData>({});
  const router = useRouter();

  const navigateTo: NavigateFunction = (screen, data = {}) => {
    setRegistrationData((prevData) => ({ ...prevData, ...data }));
    setCurrentScreen(screen);
  };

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
        return <Success />;
      default:
        return <Login navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4 font-sans overflow-y-auto">
      {renderScreen()}
    </div>
  );
}

// Login Component
interface LoginProps {
  navigateTo: NavigateFunction;
}

function Login({ navigateTo }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    try {
      if (!email || !password) {
        setError('Please fill in all fields');
        return;
      }
      await login(email, password);
      router.push('/');
    } catch (err) {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md my-auto">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Sign In
      </h2>
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-semibold mb-2">
          Email
        </label>
        <input
          type="email"
          className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500"
          placeholder="john.luck@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="mb-6">
        <label className="block text-gray-700 text-sm font-semibold mb-2">
          Password
        </label>
        <input
          type="password"
          className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button
        onClick={handleLogin}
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

// Register Component
interface RegisterProps {
  navigateTo: NavigateFunction;
}

function Register({ navigateTo }: RegisterProps) {
  const [accountType, setAccountType] = useState<'Resident' | 'Trash Collector'>(
    'Resident'
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { register } = useAuth();

  const handleRegister = async () => {
    if (!name || !email || !password) {
      setError('Please fill in all fields');
      return;
    }

    const userData = {
      name,
      email,
      password,
      accountType,
    };

    if (accountType === 'Resident') {
      try {
        // For residents, register directly with basic info
        await register(userData);
        navigateTo('success');
      } catch (err) {
        setError('Registration failed. Please try again.');
      }
    } else {
      // For trash collectors, go to additional details screen
      navigateTo('trashCollectorDetails', userData);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md my-auto">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Register
      </h2>
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-semibold mb-2">
          Name
        </label>
        <input
          type="text"
          className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500"
          placeholder="Johnluck"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-semibold mb-2">
          Email
        </label>
        <input
          type="email"
          className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500"
          placeholder="john.luck@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-semibold mb-2">
          Password
        </label>
        <input
          type="password"
          className="shadow appearance-none border rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <div className="mb-6">
        <label className="block text-gray-700 text-sm font-semibold mb-2">
          Account type
        </label>
        <div className="relative">
          <select
            className="block appearance-none w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 pr-8 rounded-xl leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            value={accountType}
            onChange={(e) =>
              setAccountType(e.target.value as 'Resident' | 'Trash Collector')
            }
          >
            <option value="Resident">Resident</option>
            <option value="Trash Collector">Trash Collector</option>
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

// Trash Collector Details Component
interface TrashCollectorDetailsProps {
  navigateTo: NavigateFunction;
  registrationData: RegistrationData;
}

function TrashCollectorDetails({
  navigateTo,
  registrationData,
}: TrashCollectorDetailsProps) {
  const [location, setLocation] = useState('Kitchen corners, Malingo');
  const [priceRateHighest, setPriceRateHighest] = useState('');
  const [priceRateLowest, setPriceRateLowest] = useState('');
  const [workingHoursStart, setWorkingHoursStart] = useState('');
  const [workingHoursEnd, setWorkingHoursEnd] = useState('');
  const [wasteType, setWasteType] = useState('Electronics');
  const [error, setError] = useState('');
  const { register } = useAuth();
  const router = useRouter();

  const handleFinalRegister = async () => {
    if (
      !location ||
      !priceRateHighest ||
      !priceRateLowest ||
      !workingHoursStart ||
      !workingHoursEnd
    ) {
      setError('Please fill in all fields');
      return;
    }

    // Ensure all required fields are present
    if (
      !registrationData.name ||
      !registrationData.email ||
      !registrationData.password ||
      !registrationData.accountType
    ) {
      setError('Missing registration data. Please start over.');
      return;
    }

    const completeUserData = {
      name: registrationData.name,
      email: registrationData.email,
      password: registrationData.password,
      accountType: registrationData.accountType,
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

    try {
      await register(completeUserData);
      navigateTo('success');
      router.push('/');
    } catch (err) {
      setError('Registration failed. Please try again.');
    }
  };

  return (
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
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
      <div className="mb-4">
        <label className="block text-gray-700 text-sm font-semibold mb-2">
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
            className="shadow appearance-none border border-gray-300 rounded-xl w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-emerald-500 pr-10"
            placeholder="Kitchen corners, Malingo"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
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
              className="hidden"
              checked={wasteType === item.type}
              onChange={() => setWasteType(item.type)}
            />
            <label
              htmlFor={`waste-${item.type}`}
              className="flex items-center cursor-pointer w-full py-2 px-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition duration-150 ease-in-out"
            >
              <span className="text-2xl mr-3">{item.icon}</span>
              <span className="text-gray-700 flex-grow">{item.type}</span>
              <div
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center
                ${
                  wasteType === item.type
                    ? 'border-emerald-500 bg-emerald-500'
                    : 'border-gray-300 bg-white'
                }`}
              >
                {wasteType === item.type && (
                  <div className="w-2.5 h-2.5 rounded-full bg-white"></div>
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

// Success Component
function Success() {
  const router = useRouter();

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
        onClick={() => router.push('/')}
        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-xl focus:outline-none focus:shadow-outline transition duration-200"
      >
        Continue
      </button>
    </div>
  );
}

export default AuthenticationApp;