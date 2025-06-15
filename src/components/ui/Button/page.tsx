import React from "react";

type Props = React.DetailedHTMLProps<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
>;

const AppButton = ({ className = "", ...rest }: Props) => {
  return (
    <button
      {...rest}
      className={`bg-[#00A884] w-[367px] h-[72px] text-white rounded hover:bg-[#00916F] cursor-pointer p-3 ${className}`}
    />
  );
};

export default AppButton;
