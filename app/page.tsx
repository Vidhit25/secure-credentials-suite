// "use client";

// import { useEffect, useState } from "react";

// export default function Page() {
//   const [length, setLength] = useState(12);
//   const [upper, setUpper] = useState(true);
//   const [lower, setLower] = useState(true);
//   const [numbers, setNumbers] = useState(true);
//   const [special, setSpecial] = useState(false);
//   const [password, setPassword] = useState("");
//   const [strength, setStrength] = useState("");
//   const [copied, setCopied] = useState(false);

//   const [mode, setMode] = useState<"text" | "wifi">("text");
//   const [text, setText] = useState("");
//   const [ssid, setSsid] = useState("");
//   const [wifiPass, setWifiPass] = useState("");
//   const [security, setSecurity] = useState("WPA");

//   const generatePassword = () => {
//     let chars = "";
//     if (upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
//     if (lower) chars += "abcdefghijklmnopqrstuvwxyz";
//     if (numbers) chars += "0123456789";
//     if (special) chars += "!@#$%^&*()_+{}[]<>?";

//     if (!chars) return "";

//     let result = "";
//     for (let i = 0; i < length; i++) {
//       result += chars[Math.floor(Math.random() * chars.length)];
//     }
//     return result;
//   };

//   const calculateStrength = (pass: string) => {
//     let score = 0;
//     if (pass.length >= 10) score++;
//     if (/[A-Z]/.test(pass)) score++;
//     if (/[a-z]/.test(pass)) score++;
//     if (/[0-9]/.test(pass)) score++;
//     if (/[^A-Za-z0-9]/.test(pass)) score++;

//     if (score <= 2) return "Weak";
//     if (score === 3) return "Medium";
//     if (score === 4) return "Strong";
//     return "Excellent";
//   };

//   useEffect(() => {
//     const p = generatePassword();
//     setPassword(p);
//     setStrength(calculateStrength(p));
//   }, [length, upper, lower, numbers, special]);

//   const copyPassword = async () => {
//     if (!password) return;
//     await navigator.clipboard.writeText(password);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 1500);
//   };

//   const getQRData = () => {
//     if (mode === "wifi") {
//       return `WIFI:S:${ssid};T:${security};P:${wifiPass};;`;
//     }
//     return text;
//   };

//   const qrURL = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
//     getQRData()
//   )}`;

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white p-6 pb-24">

//       <h1 className="text-3xl font-bold text-center mb-8">
//         Secure Credentials & Local Share Suite
//       </h1>

//       <div className="grid md:grid-cols-2 gap-6">

//         {/* PASSWORD CARD */}
//         <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl 
//         shadow-[0_0_30px_rgba(0,0,0,0.6)] 
//         hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] 
//         hover:border-blue-400/40 
//         transition-all duration-300">

//           <h2 className="text-xl mb-4 font-semibold">Password Generator</h2>

//           <input
//             value={password}
//             readOnly
//             className="w-full p-2 mb-4 rounded-lg bg-white/5 border border-white/10 
//             focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />

//           <div className="mb-2">Length: {length}</div>

//           <input
//             type="range"
//             min={6}
//             max={64}
//             value={length}
//             onChange={(e) => setLength(Number(e.target.value))}
//             className="w-full mb-4"
//           />

//           <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
//             {[
//               ["Uppercase", upper, setUpper],
//               ["Lowercase", lower, setLower],
//               ["Numbers", numbers, setNumbers],
//               ["Special", special, setSpecial],
//             ].map(([label, value, setter]: any) => (
//               <label key={label} className="cursor-pointer">
//                 <input
//                   type="checkbox"
//                   checked={value}
//                   onChange={() => setter(!value)}
//                   className="mr-2"
//                 />
//                 {label}
//               </label>
//             ))}
//           </div>

//           {/* Strength */}
//           <div className={`mb-3 font-semibold ${strength === "Weak" && "text-red-400"
//             } ${strength === "Medium" && "text-yellow-400"
//             } ${strength === "Strong" && "text-blue-400"
//             } ${strength === "Excellent" && "text-green-400"
//             }`}>
//             Strength: {strength}
//           </div>

//           <button
//             onClick={copyPassword}
//             className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 
//             hover:from-blue-500 hover:to-indigo-500 
//             active:scale-95 transition-all duration-200 
//             shadow-lg hover:shadow-blue-500/40"
//           >
//             Copy Password
//           </button>

//           {copied && (
//             <div className="text-green-400 mt-2 text-sm animate-pulse">
//               Copied!
//             </div>
//           )}
//         </div>

//         {/* QR CARD */}
//         <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl 
//         shadow-[0_0_30px_rgba(0,0,0,0.6)] 
//         hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] 
//         hover:border-blue-400/40 
//         transition-all duration-300">

//           <h2 className="text-xl mb-4 font-semibold">QR Code Generator</h2>

//           <div className="flex gap-2 mb-4">
//             {["text", "wifi"].map((m) => (
//               <button
//                 key={m}
//                 onClick={() => setMode(m as any)}
//                 className={`px-3 py-1 rounded-lg transition-all duration-200 ${mode === m
//                   ? "bg-blue-600 shadow-md shadow-blue-500/40"
//                   : "bg-white/5 hover:bg-white/10"
//                   }`}
//               >
//                 {m === "text" ? "Text/URL" : "Wi-Fi"}
//               </button>
//             ))}
//           </div>

//           {mode === "text" ? (
//             <input
//               value={text}
//               onChange={(e) => setText(e.target.value)}
//               placeholder="Enter text or URL"
//               className="w-full p-2 mb-4 rounded-lg bg-white/5 border border-white/10 
//               focus:outline-none focus:ring-2 focus:ring-blue-500"
//             />
//           ) : (
//             <>
//               <input
//                 value={ssid}
//                 onChange={(e) => setSsid(e.target.value)}
//                 placeholder="SSID / wifi name"
//                 className="w-full p-2 mb-2 rounded-lg bg-white/5 border border-white/10"
//               />
//               <input
//                 value={wifiPass}
//                 onChange={(e) => setWifiPass(e.target.value)}
//                 placeholder="Password"
//                 className="w-full p-2 mb-2 rounded-lg bg-white/5 border border-white/10"
//               />
//               <select
//                 value={security}
//                 onChange={(e) => setSecurity(e.target.value)}
//                 className="w-full p-2 mb-4 rounded-lg bg-white/5 border border-white/10"
//               >
//                 <option>WPA</option>
//                 <option>WEP</option>
//                 <option>None</option>
//               </select>
//             </>
//           )}

//           <div className="flex justify-center mb-4">
//             <img
//               src={qrURL}
//               className="rounded-lg bg-white p-2 transition-transform duration-300 hover:scale-105 hover:shadow-xl"
//             />
//           </div>

//           <a
//             href={qrURL}
//             download="qr.png"
//             className="block text-center py-2 rounded-lg 
//             bg-gradient-to-r from-green-600 to-emerald-600 
//             hover:from-green-500 hover:to-emerald-500 
//             transition-all duration-200 
//             shadow-lg hover:shadow-green-500/40"
//           >
//             Download QR Code
//           </a>
//         </div>
//       </div>

//       {/* FOOTER */}
//       <footer className="fixed bottom-0 left-0 w-full 
//       bg-black/40 backdrop-blur-lg border-t border-white/10 
//       p-3 flex flex-col md:flex-row justify-between items-center text-sm">

//         <a
//           href="https://digitalheroesco.com"
//           target="_blank"
//           className="px-4 py-2 rounded-lg 
//           bg-gradient-to-r from-blue-600 to-indigo-600 
//           hover:from-blue-500 hover:to-indigo-500 
//           transition-all shadow-md hover:shadow-blue-500/40 mb-2 md:mb-0"
//         >
//           Built for Digital Heroes
//         </a>

//         <div>
//           Name: Vidhit Hatwaliya | Email: vidhit56789@gmial.com
//         </div>
//       </footer>
//     </div>
//   );
// }





"use client";

import { useEffect, useState } from "react";

export default function Page() {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  const [length, setLength] = useState(12);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [special, setSpecial] = useState(false);
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("");
  const [copied, setCopied] = useState(false);

  const [mode, setMode] = useState<"text" | "wifi">("text");
  const [text, setText] = useState("");
  const [ssid, setSsid] = useState("");
  const [wifiPass, setWifiPass] = useState("");
  const [security, setSecurity] = useState("WPA");

  // Splash timing
  useEffect(() => {
    const fadeTimer = setTimeout(() => setFadeOut(true), 1500);
    const removeTimer = setTimeout(() => setLoading(false), 2000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  // Password Generator
  const generatePassword = () => {
    let chars = "";
    if (upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (lower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (numbers) chars += "0123456789";
    if (special) chars += "!@#$%^&*()_+{}[]<>?";
    if (!chars) return "";

    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars[Math.floor(Math.random() * chars.length)];
    }
    return result;
  };

  const calculateStrength = (pass: string) => {
    let score = 0;
    if (pass.length >= 10) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[a-z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 2) return "Weak";
    if (score === 3) return "Medium";
    if (score === 4) return "Strong";
    return "Excellent";
  };

  useEffect(() => {
    const p = generatePassword();
    setPassword(p);
    setStrength(calculateStrength(p));
  }, [length, upper, lower, numbers, special]);

  const copyPassword = async () => {
    if (!password) return;
    await navigator.clipboard.writeText(password);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  // QR Logic
  const getQRData = () => {
    if (mode === "wifi") {
      return `WIFI:S:${ssid};T:${security};P:${wifiPass};;`;
    }
    return text;
  };

  const qrURL = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(
    getQRData()
  )}`;

  // Splash Screen
  if (loading) {
    return (
      <div
        className={`h-screen flex flex-col items-center justify-center 
        bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white
        transition-opacity duration-700 ${fadeOut ? "opacity-0" : "opacity-100"
          }`}
      >
        <div className="text-5xl mb-4 animate-pulse">🔐</div>

        <h1 className="text-2xl font-bold tracking-wide">
          Password & QR Generator
        </h1>

        <p className="text-sm text-gray-400 mt-2">
          Loading secure tools...
        </p>

        <div className="mt-6 w-40 h-1 bg-gray-700 rounded overflow-hidden">
          <div className="h-full bg-blue-500 animate-pulse w-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white p-6 pb-24 transition-opacity duration-700 opacity-100">

      <h1 className="text-3xl font-bold text-center mb-8">
        Secure Credentials & Local Share Suite
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        {/* PASSWORD */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl 
        shadow-lg hover:shadow-blue-500/30 hover:border-blue-400/40 transition-all duration-300">

          <h2 className="text-xl mb-4 font-semibold">Password Generator</h2>

          <input
            value={password}
            readOnly
            className="w-full p-2 mb-4 rounded-lg bg-white/5 border border-white/10 focus:ring-2 focus:ring-blue-500"
          />

          <div className="mb-2">Length: {length}</div>

          <input
            type="range"
            min={6}
            max={64}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full mb-4"
          />

          <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
            {[
              ["Uppercase", upper, setUpper],
              ["Lowercase", lower, setLower],
              ["Numbers", numbers, setNumbers],
              ["Special", special, setSpecial],
            ].map(([label, value, setter]: any) => (
              <label key={label}>
                <input
                  type="checkbox"
                  checked={value}
                  onChange={() => setter(!value)}
                  className="mr-2"
                />
                {label}
              </label>
            ))}
          </div>

          <div className={`mb-3 font-semibold ${strength === "Weak" && "text-red-400"
            } ${strength === "Medium" && "text-yellow-400"
            } ${strength === "Strong" && "text-blue-400"
            } ${strength === "Excellent" && "text-green-400"
            }`}>
            Strength: {strength}
          </div>

          <button
            onClick={copyPassword}
            className="w-full py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 active:scale-95 transition shadow-lg hover:shadow-blue-500/40"
          >
            Copy Password
          </button>

          {copied && (
            <div className="text-green-400 mt-2 text-sm animate-pulse">
              Copied!
            </div>
          )}
        </div>

        {/* QR */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl 
        shadow-lg hover:shadow-blue-500/30 hover:border-blue-400/40 transition-all duration-300">

          <h2 className="text-xl mb-4 font-semibold">QR Code Generator</h2>

          <div className="flex gap-2 mb-4">
            {["text", "wifi"].map((m) => (
              <button
                key={m}
                onClick={() => setMode(m as any)}
                className={`px-3 py-1 rounded-lg ${mode === m
                    ? "bg-blue-600 shadow-md shadow-blue-500/40"
                    : "bg-white/5 hover:bg-white/10"
                  }`}
              >
                {m === "text" ? "Text/URL" : "Wi-Fi"}
              </button>
            ))}
          </div>

          {mode === "text" ? (
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Enter text or URL"
              className="w-full p-2 mb-4 rounded-lg bg-white/5 border border-white/10 focus:ring-2 focus:ring-blue-500"
            />
          ) : (
            <>
              <input
                value={ssid}
                onChange={(e) => setSsid(e.target.value)}
                placeholder="SSID / Wi-Fi name"
                className="w-full p-2 mb-2 rounded-lg bg-white/5 border border-white/10"
              />
              <input
                value={wifiPass}
                onChange={(e) => setWifiPass(e.target.value)}
                placeholder="Password"
                className="w-full p-2 mb-2 rounded-lg bg-white/5 border border-white/10"
              />
              <select
                value={security}
                onChange={(e) => setSecurity(e.target.value)}
                className="w-full p-2 mb-4 rounded-lg bg-white/5 border border-white/10"
              >
                <option>WPA</option>
                <option>WEP</option>
                <option>None</option>
              </select>
            </>
          )}

          <div className="flex justify-center mb-4">
            <img
              src={qrURL}
              className="rounded-lg bg-white p-2 hover:scale-105 transition"
            />
          </div>

          <a
            href={qrURL}
            download="qr.png"
            className="block text-center py-2 rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 transition shadow-lg hover:shadow-green-500/40"
          >
            Download QR Code
          </a>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="fixed bottom-0 left-0 w-full bg-black/40 backdrop-blur-lg border-t border-white/10 p-3 flex flex-col md:flex-row justify-between items-center text-sm">
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          className="px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-md hover:shadow-blue-500/40 mb-2 md:mb-0"
        >
          Built for Digital Heroes
        </a>

        <div>
          Name: Vidhit Hatwaliya | Email: vidhit56789@gmail.com
        </div>
      </footer>
    </div>
  );
}
