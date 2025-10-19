import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Button,
  Checkbox,
  FormControlLabel,
  Snackbar,
  Alert,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import Bg from "../Images/banner/landing.jpg";
import Logo from "../Images/banner/logo.svg";

export default function Landing() {
  const [day, setDay] = useState(null);
  const [month, setMonth] = useState(null);
  const [year, setYear] = useState(null);
  const [remember, setRemember] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const navigate = useNavigate();

  // ✅ Check session on mount
  useEffect(() => {
    const verified = sessionStorage.getItem("ageVerified");
    if (verified === "true") {
      navigate("/home");
    }
  }, [navigate]);

  // ✅ Form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!day || !month || !year) {
      setErrorMsg("⚠️ Please enter your full date of birth!");
      setOpenSnackbar(true);
      return;
    }

    const birthDate = new Date(`${year}-${month}-${day}`);
    if (isNaN(birthDate.getTime())) {
      setErrorMsg("⚠️ Invalid date format. Please check again!");
      setOpenSnackbar(true);
      return;
    }

    const ageDifMs = Date.now() - birthDate.getTime();
    const ageDate = new Date(ageDifMs);
    const age = Math.abs(ageDate.getUTCFullYear() - 1970);

    if (age >= 18) {
      // ✅ Save session info
      sessionStorage.setItem("ageVerified", "true");
      navigate("/home");
    } else {
      setErrorMsg("🚫 You must be 18 years or older to enter!");
      setOpenSnackbar(true);
    }
  };

  // ✅ Scrollable number pickers
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const years = Array.from(
    { length: 100 },
    (_, i) => new Date().getFullYear() - i
  );

  const NumberScroller = ({ values, selected, setSelected, label }) => (
    <div className="flex flex-col items-center w-[28vw] sm:w-24 md:w-28 h-40 bg-white/80 rounded-lg overflow-hidden shadow-md">
      <span className="text-xs font-bold text-black mt-1">{label}</span>
      <div className="relative flex-1 w-full overflow-y-scroll hide-scrollbar text-center">
        {values.map((val) => (
          <motion.div
            key={val}
            onClick={() => setSelected(val)}
            className={`cursor-pointer py-1 text-lg font-semibold ${selected === val ? "text-red-600 scale-110" : "text-gray-700"
              }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {val}
          </motion.div>
        ))}
      </div>
    </div>
  );

  return (
    <div
      className="relative w-screen h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat overflow-hidden"
      style={{
        backgroundImage: `url(${Bg})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content Box */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center text-white w-[92vw] sm:w-[80vw] md:w-[60vw] lg:w-[40vw]
                   max-w-xl px-4 py-6 sm:px-6 md:px-8 bg-black/40 rounded-2xl shadow-lg flex flex-col items-center justify-center"
        style={{ maxHeight: "90vh" }}
      >
        {/* Logo */}
        <motion.img
          src={Logo}
          alt="Logo"
          className="mx-auto w-24 sm:w-28 md:w-36 lg:w-40 mb-6"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        />

        {/* Title */}
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold mb-6 leading-snug px-2">
          PLEASE CONFIRM THAT YOU ARE OVER 18 YEARS OLD
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-6 items-center w-full"
        >
          {/* Date Inputs */}
          <div className="flex gap-3 sm:gap-4 justify-center w-full">
            <NumberScroller
              values={days}
              selected={day}
              setSelected={setDay}
              label="Day"
            />
            <NumberScroller
              values={months}
              selected={month}
              setSelected={setMonth}
              label="Month"
            />
            <NumberScroller
              values={years}
              selected={year}
              setSelected={setYear}
              label="Year"
            />
          </div>


          {/* Button */}
          <Button
            type="submit"
            variant="contained"
            size="large"
            sx={{
              bgcolor: "#ffffff",
              color: "#000000",
              fontWeight: "bold",
              px: { xs: 4, sm: 6 },
              py: 1.5,
              borderRadius: "12px",
              "&:hover": { bgcolor: "#f5f5f5" },
            }}
          >
            CONTINUE
          </Button>
        </form>
      </motion.div>

      {/* Snackbar Popup */}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="error" onClose={() => setOpenSnackbar(false)}>
          {errorMsg}
        </Alert>
      </Snackbar>
    </div>
  );
}
