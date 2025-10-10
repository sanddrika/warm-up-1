"use client";
import { useState } from "react";

export default function LogIn() {
  return (
    <>
      <h1>Log in</h1>
      <Field />
      {/* <Button /> */}
    </>
  );
}

const Field = ({}) => {
  const [name, setName] = useState("");
  const click = () => {
    console.log("some name", name);
  };
  return (
    <div>
      <label className=" ml-[50px] text-[17px] text-gray-900">name</label>
      <input
        value={name}
        onChange={(e) => {
          setName(e.target.value);
        }}
        type="text"
        className="flex
 ml-[10px] bg-gray-400 border
 rounded ml-[50px] mt-[10px] pl-[20px]"
      />
      <button className="bg-gray-400 m-[50px] px-[5px]" onClick={click}>
        send it
      </button>
    </div>
  );
};

const Button = () => {
  return <button className="bg-gray-400 m-[50px] px-[5px] ">log in</button>;
};
