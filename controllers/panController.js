const { isValidPan } = require("../utils/panValidator");

exports.verifyPan = (req, res) => {
  const { pan } = req.body;

  // API Key check (optional)
  const apiKey = req.headers["x-api-key"];
  if (apiKey && apiKey !== "test123") {
    return res.status(401).json({
      status: "FAILED",
      code: "UNAUTHORIZED",
      message: "Invalid API Key"
    });
  }

  if (!pan) {
    return res.status(400).json({
      status: "FAILED",
      code: "BAD_REQUEST",
      message: "PAN is required"
    });
  }

  const normalizedPan = pan.toUpperCase().trim();
  const isValid = isValidPan(normalizedPan);

  // Simulate random failure (20%)
  if (Math.random() < 0.2) {
    return res.status(500).json({
      status: "FAILED",
      code: "TIMEOUT",
      message: "SurePass timeout error"
    });
  }

  // Simulate delay (real API feel)
  setTimeout(() => {

    // Forced failure case
    if (normalizedPan === "FAIL1234F") {
      return res.status(500).json({
        status: "FAILED",
        code: "SERVER_ERROR",
        message: "SurePass internal error"
      });
    }

    // Invalid PAN
    if (!isValid) {
      return res.status(200).json({
        status: "FAILED",
        code: "PAN_INVALID",
        message: "PAN is invalid",
        provider: "SurePass",
        data: {
          pan: normalizedPan,
          panStatus: "F"
        }
      });
    }

    // SUCCESS RESPONSE
    return res.status(200).json({
      status: "SUCCESS",
      code: "PAN_VERIFIED",
      message: "PAN is valid",
      provider: "SurePass",
      meta: {
        fallbackUsed: false
      },
      data: {
        pan: normalizedPan,
        fullName: "PAVAN RAM YADAV",
        firstName: "Pavan",
        middleName: "RAM",
        lastName: "YADAV",
        panStatus: "E",
        panStatusDesc: "EXISTING AND VALID",
        aadhaarLinked: true,
        aadhaarStatusDesc: "Aadhaar Seeding is Successful",
        category: "person",
        clientId: "mock_" + Math.random().toString(36).substring(2, 10)
      }
    });

  }, 1000); // 1 sec delay
};