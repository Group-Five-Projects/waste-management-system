import React from 'react';

type Props = React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>;

const AppButton = (props: Props) => {
  return (
    <button
      {...props}
      className={`bg-[#00A884] w-[367px] h-[72px] text-white rounded hover:cursor-pointer p-3 ${props.className || ''}`}
    />
  );
};

export default AppButton;
