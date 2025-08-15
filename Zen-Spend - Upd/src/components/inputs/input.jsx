import React, { useState } from "react";
import styled from "styled-components";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

const Input = ({ value, onChange, type = "text", label, placeholder }) => {
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <InputWrapper>
      {label && <label className="input-label">{label}</label>}

      <div className="input-container">
        <input
          type={type === "password" && showPassword ? "text" : type}
          placeholder={placeholder}
          className="input"
          value={value}
          onChange={(e) => onChange(e)}
        />

        {type === "password" && (
          <>
            {showPassword ? (
              <FaRegEye
                size={20}
                className="icon"
                onClick={toggleShowPassword}
              />
            ) : (
              <FaRegEyeSlash
                size={20}
                className="icon"
                onClick={toggleShowPassword}
              />
            )}
          </>
        )}
      </div>
    </InputWrapper>
  );
};

const InputWrapper = styled.div`
  .input-label {
    font-size: 13px;
    color: #1e293b; /* slate-800 */
    display: block;
    margin-bottom: 4px;
  }

  .input-container {
    position: relative;
    width: 100%;
  }

  .input {
    width: 100%;
    padding: 0.875rem 2.5rem 0.875rem 0.875rem; /* padding for icon space */
    font-size: 1rem;
    border: 1.5px solid #000;
    border-radius: 0.5rem;
    box-shadow: 2.5px 3px 0 #000;
    outline: none;
    transition: ease 0.25s;
    background: rgba(255, 255, 255, 0.25); /* glass effect */
    backdrop-filter: blur(8px);
    color: #000;
  }

  .input:focus {
    box-shadow: 5.5px 7px 0 black;
    border-color: #6b21a8; /* violet on focus */
  }

  .input::placeholder {
    color: #444;
  }

  .icon {
    position: absolute;
    right: 10px;
    top: 50%;
    transform: translateY(-50%);
    color: #6b21a8; /* violet icon */
    cursor: pointer;
    transition: color 0.2s;
  }

  .icon:hover {
    color: #4c1d95;
  }
`;

export default Input;
