import { fetchBreaches } from "../services/leakCheckService.js";

export const checkEmailBreaches = async (req, res) => {
  const { email } = req.params;

  try {
    const result = await fetchBreaches(email);
    res.json(result);
  } catch (error) {
    console.error("❌ Error in controller:", error.message);
    res.status(500).json({ error: "Failed to fetch breaches" });
  }
};
