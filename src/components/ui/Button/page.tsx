/*
Corrections
Add a hover state
For better readability, destructure the props 
e.g

const AppButton = (props: Props) => { 

Better readability and understanding
const AppButton = ({className}:Props) => {   

*/

import React from "react";

type Props = React.DetailedHTMLProps<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  HTMLButtonElement
>;

const AppButton = (props: Props) => {
  return (
    <button
      {...props}
      className={`bg-[#00A884] w-[367px] h-[72px] text-white rounded hover:cursor-pointer p-3 ${
        props.className || ""
      }`}
    />
  );
};

export default AppButton;
