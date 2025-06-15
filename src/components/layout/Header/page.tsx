import React from "react";
import { ArrowLeft } from "lucide-react";

type Props = {
  label: string;
  rightContent?: React.ReactNode;
};

const AppHeaderBar: React.FC<Props> = ({ label, rightContent }) => {
  return (
    <div className="flex justify-between items-center px-4 py-2">
      <button className="flex items-center text-gray-800 hover:text-black space-x-2">
        <ArrowLeft size={16} color="white" />
        <span className="font-medium text-white">{label}</span>
      </button>
      {rightContent && <div>{rightContent}</div>}
    </div>
  );
};

export default AppHeaderBar;
