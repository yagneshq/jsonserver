import React from "react";

const ErrorMessage = ({ errorMessage = "" }) => {
  return (
    <p
      style={{
        backgroundColor: "pink",
        color: "red",
        width: "auto",
        height: "30px",
        display: "block",
      }}
    >
      {errorMessage}
    </p>
  );
};

export default ErrorMessage;
