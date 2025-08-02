import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const [value, setValue] = useState("");
  const navigate = useNavigate();
  const handleClick = () => {
    if (value.trim()) {
      navigate(`/room/${value}`);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Segoe UI, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Animated floating circles */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 0,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: "rgba(118,75,162,0.15)",
            left: "10%",
            top: "20%",
            animation: "float1 8s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: "rgba(102,126,234,0.18)",
            left: "70%",
            top: "10%",
            animation: "float2 10s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 60,
            height: 60,
            borderRadius: "50%",
            background: "rgba(102,126,234,0.12)",
            left: "60%",
            top: "70%",
            animation: "float3 12s ease-in-out infinite",
          }}
        />
        <style>
          {`
            @keyframes float1 {
              0%, 100% { transform: translateY(0px);}
              50% { transform: translateY(-30px);}
            }
            @keyframes float2 {
              0%, 100% { transform: translateY(0px);}
              50% { transform: translateY(40px);}
            }
            @keyframes float3 {
              0%, 100% { transform: translateY(0px);}
              50% { transform: translateY(-20px);}
            }
            .fade-in {
              animation: fadeIn 1.2s ease;
            }
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(30px);}
              to { opacity: 1; transform: translateY(0);}
            }
            .button-animate:hover {
              filter: brightness(1.1);
              transform: scale(1.04);
            }
            .input-animate:focus {
              border-color: #764ba2;
              box-shadow: 0 0 0 2px #764ba233;
            }
          `}
        </style>
      </div>
      <div
        className="fade-in"
        style={{
          background: "#fff",
          padding: "40px 32px",
          borderRadius: "16px",
          boxShadow: "0 8px 32px rgba(44, 62, 80, 0.15)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          minWidth: "320px",
          zIndex: 1,
        }}
      >
        {/* Picture and caption */}
        <img
          src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80"
          alt="Video meeting"
          style={{
            width: "120px",
            height: "120px",
            borderRadius: "50%",
            objectFit: "cover",
            marginBottom: "16px",
            boxShadow: "0 4px 16px rgba(102,126,234,0.15)",
            border: "4px solid #f3f0fa",
            animation: "fadeIn 1.5s",
          }}
        />
        <div
          style={{ marginBottom: "12px", color: "#764ba2", fontWeight: 500 }}
        >
          <span role="img" aria-label="sparkles">
            ✨
          </span>{" "}
          Connect. Meet. Collaborate.
        </div>
        <h1 style={{ color: "#764ba2", marginBottom: "16px" }}>SoloMeet</h1>
        <p style={{ color: "#555", marginBottom: "24px", textAlign: "center" }}>
          Enter a room ID to join or create a meeting room.
          <br />
          <span style={{ color: "#667eea", fontSize: "15px" }}>
            Your private space for video meetings.
          </span>
        </p>
        <input
          type="text"
          placeholder="Enter Room ID"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="input-animate"
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginBottom: "16px",
            width: "100%",
            fontSize: "16px",
            outline: "none",
            transition: "border 0.2s, box-shadow 0.2s",
          }}
        />
        <button
          onClick={handleClick}
          className="button-animate"
          style={{
            padding: "12px 32px",
            borderRadius: "8px",
            border: "none",
            background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer",
            transition: "background 0.2s, transform 0.2s, filter 0.2s",
          }}
        >
          Join
        </button>
      </div>
    </div>
  );
}

export default Home;
