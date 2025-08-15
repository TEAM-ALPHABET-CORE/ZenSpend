import React from "react";
import CARD_2 from "../../assets/images/card2.jpg";
import Alphabet_Logo from "../../assets/images/alphabet.png";


import {
  LuTrendingUpDown,
  LuWallet,
  LuPiggyBank,
  LuCreditCard,
} from "react-icons/lu";

// SAFE: no uncommon icons, no arbitrary Tailwind values
const AuthLayout = ({ children }) => {
  return (
    <div className="flex">
      {/* LEFT: brand + content */}
      <div className="relative w-screen h-screen md:w-[60vw] px-12 pt-10 pb-12 overflow-hidden">
        {/* soft gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50" />

        {/* gradient blobs (safe blur) */}
        <div className="absolute -top-24 -left-20 w-72 h-72 bg-violet-300/40 blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-fuchsia-300/40 blur-3xl animate-pulse" />

        {/* top glow line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400" />

        {/* faint icons (reuse ones you already have) */}
        <LuWallet className="absolute top-36 left-8 text-violet-500/15 animate-bounce" size={42} />
        <LuCreditCard className="absolute bottom-40 right-12 text-fuchsia-500/15 animate-pulse" size={40} />

        {/* content */}
        <div className="relative z-10">
<header className="flex items-center gap-3 mb-6">
  <img
    src={Alphabet_Logo}
    alt="ZenSpend Logo"
    className="w-15 h-15 rounded-full border-2 border-violet-300 shadow-lg shadow-violet-400/40 hover:scale-105 transition-transform duration-300"
  />
  <div>
    <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-700 via-fuchsia-600 to-indigo-600 bg-clip-text text-transparent">
      ZenSpend
    </h1>
    <p className="text-slate-600 text-sm md:text-base">
      Smarter spending, clearer goals.
    </p>
  </div>
</header>

          <main className="mt-6">{children}</main>
        </div>
      </div>

      {/* RIGHT: decorative panel */}
      <div className="hidden md:block w-[40vw] h-screen relative overflow-hidden p-8 bg-gradient-to-br from-violet-100 via-purple-50 to-fuchsia-100">
        <div className="absolute -top-16 -left-20 w-80 h-80 rounded-full bg-fuchsia-300/30 blur-3xl animate-pulse" />
        <div className="absolute bottom-10 -right-24 w-96 h-96 rounded-full bg-indigo-300/25 blur-3xl animate-pulse" />
        <div className="absolute top-1/2 -translate-y-1/2 -left-10 w-56 h-56 rounded-[48px] bg-violet-500/70 rotate-12" />
        <div className="absolute bottom-6 left-8 w-44 h-44 rounded-[40px] border-[18px] border-fuchsia-500/60" />

        <LuWallet className="absolute top-10 right-14 text-violet-500/20" size={42} />
        <LuCreditCard className="absolute top-40 right-10 text-fuchsia-500/20" size={38} />
        <LuPiggyBank className="absolute bottom-28 left-12 text-indigo-500/20" size={44} />

        <div className="absolute left-10 top-24 right-10 max-w-sm">
          <StatsInfoCard
            icon={<LuTrendingUpDown />}
            label="Track income & expenses with AI insights"
            Value="430,000"
            color="bg-gradient-to-r from-violet-500 to-fuchsia-500"
          />
        </div>

        <img
          src={CARD_2}
          alt="card"
          className="w-64 lg:w-[88%] absolute bottom-8 left-1/2 -translate-x-1/2 rounded-xl shadow-2xl shadow-purple-400/30 hover:scale-105 transition-transform duration-500"
        />
      </div>
    </div>
  );
};

export default AuthLayout;

const StatsInfoCard = ({ icon, label, Value, color }) => {
  return (
    <div className="flex items-center gap-4 rounded-2xl p-4 backdrop-blur-md bg-white/70 border border-white/40 shadow-lg hover:shadow-xl transition-shadow duration-300">
      <div className={`w-12 h-12 shrink-0 flex items-center justify-center text-[22px] text-white ${color} rounded-full shadow-md`}>
        {icon}
      </div>
      <div>
        <h6 className="text-xs text-slate-600 mb-1">{label}</h6>
        <span className="text-[20px] font-semibold text-slate-900">${Value}</span>
      </div>
    </div>
  );
};
