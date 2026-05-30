import React from "react";

const AvailabilityBadge = React.memo(({ available }) => {
  return (
    <span
      style={{
        padding: "6px 12px",
        borderRadius: "20px",
        fontSize: "0.8rem",
        backgroundColor: available ? "#4CAF50" : "#f44336",
        color: "#fff",
      }}
    >
      {available ? "Available" : "Unavailable"}
    </span>
  );
});

export default AvailabilityBadge;
