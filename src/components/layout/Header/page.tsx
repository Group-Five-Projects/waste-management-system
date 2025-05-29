import React from 'react';

// This is not the header

type Props = React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

const AppHeader = (props: Props) => {
  return (
    <div
      {...props}
      className={`bg-[#00A884] w-full h-[48px] px-4 flex items-center text-white font-semibold rounded fixed top-1 p-3 left-0 z-50 ${props.className || ''}`}
    >
      {props.children}
    </div>
  );
};

export default AppHeader;
