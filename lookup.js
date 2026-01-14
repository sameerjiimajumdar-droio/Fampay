const fetch = require('node-fetch');

module.exports = async (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');
  
  // Get UPI ID from query
  const { id } = req.query;
  
  if (!id) {
    return res.status(400).json({
      error: "UPI ID is required",
      usage: "shyamjii@fam"
    });
  }
  
  try {
    const cleanUpiId = id.toString().trim();
    
    // Validate UPI format
    if (!cleanUpiId.includes('@')) {
      return res.status(400).json({
        error: "Invalid UPI ID",
        message: "Must include @ symbol (e.g., shyamjii@fam)"
      });
    }
    
    // Call Fampay API
    const apiUrl = `https://fampay-2-number-paid.vercel.app/api/lookup?id=${encodeURIComponent(cleanUpiId)}`;
    
    const response = await fetch(apiUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0'
      },
      timeout: 10000
    });
    
    const data = await response.json();
    
    // Return Fampay API response
    return res.status(200).json(data);
    
  } catch (error) {
    return res.status(500).json({
      error: "API Error",
      message: error.message
    });
  }
};
