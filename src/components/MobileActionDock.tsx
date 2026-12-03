import React from "react";
import { Phone, Calendar, CloudLightning, UploadCloud, UserCheck } from "lucide-react";

interface MobileActionDockProps {
  onCall: () => void;
  onSchedule: () => void;
  onStormHelp: () => void;
  onUploadDocs: () => void;
  onCustomerLogin: () => void;
}

export const MobileActionDock: React.FC<MobileActionDockProps> = ({
  onSchedule,
  onStormHelp,
  onUploadDocs,
  onCustomerLogin
}) => {
  return (
    <nav aria-label="Mobile quick actions" className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-zinc-950/95 backdrop-blur-xl border-t border-zinc-800/90 px-2 py-2 shadow-2xl safe-area-bottom">
      <div className="grid grid-cols-5 gap-1 text-center font-mono">
        {/* 1. Call Nimbus Roofing */}
        <a
          href="tel:2146126696"
          className="flex flex-col items-center justify-center p-1.5 rounded-xl hover:bg-zinc-900 active:scale-95 text-zinc-300 hover:text-white transition"
        >
          <div className="p-1.5 rounded-lg bg-blue-600/20 text-blue-400 mb-0.5">
            <Phone className="w-4 h-4" />
          </div>
          <span className="text-[9px] font-bold tracking-tight">Call</span>
        </a>

        {/* 2. Schedule Inspection */}
        <button
          onClick={onSchedule}
          className="flex flex-col items-center justify-center p-1.5 rounded-xl hover:bg-zinc-900 active:scale-95 text-zinc-300 hover:text-white transition cursor-pointer"
        >
          <div className="p-1.5 rounded-lg bg-emerald-600/20 text-emerald-400 mb-0.5">
            <Calendar className="w-4 h-4" />
          </div>
          <span className="text-[9px] font-bold tracking-tight">Inspect</span>
        </button>

        {/* 3. Storm Damage Help */}
        <button
          onClick={onStormHelp}
          className="flex flex-col items-center justify-center p-1.5 rounded-xl hover:bg-zinc-900 active:scale-95 text-zinc-300 hover:text-white transition cursor-pointer"
        >
          <div className="p-1.5 rounded-lg bg-amber-600/20 text-amber-400 mb-0.5">
            <CloudLightning className="w-4 h-4" />
          </div>
          <span className="text-[9px] font-bold tracking-tight">Storm</span>
        </button>

        {/* 4. Upload Claim Documents */}
        <button
          onClick={onUploadDocs}
          className="flex flex-col items-center justify-center p-1.5 rounded-xl hover:bg-zinc-900 active:scale-95 text-zinc-300 hover:text-white transition cursor-pointer"
        >
          <div className="p-1.5 rounded-lg bg-purple-600/20 text-purple-400 mb-0.5">
            <UploadCloud className="w-4 h-4" />
          </div>
          <span className="text-[9px] font-bold tracking-tight">Upload</span>
        </button>

        {/* 5. Customer Login */}
        <button
          onClick={onCustomerLogin}
          className="flex flex-col items-center justify-center p-1.5 rounded-xl hover:bg-zinc-900 active:scale-95 text-zinc-300 hover:text-white transition cursor-pointer"
        >
          <div className="p-1.5 rounded-lg bg-cyan-600/20 text-cyan-400 mb-0.5">
            <UserCheck className="w-4 h-4" />
          </div>
          <span className="text-[9px] font-bold tracking-tight">Portal</span>
        </button>
      </div>
    </nav>
  );
};
