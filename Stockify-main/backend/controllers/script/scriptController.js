const Scrip = require("../../models/Scrip");

module.exports.add_script = async (req, res) => {
  try {
    const {
      scriptName,
      price,
      percentageChange,
      percentageType,
      symbol,
      low,
      high,
      open,
      close,
      scriptToken,
      exchange,
      segment,
      scriptType,
    } = req.body;

    // Validate required fields
    if (!scriptName || !symbol || !price || !exchange) {
      return res.status(400).json({
        success: false,
        message:
          "Missing required fields: scriptName, symbol, price, and exchange are required.",
      });
    }

    const scriptKey = `${exchange}_${symbol}`;

    // Check for duplicate scriptKey
    const existingScrip = await Scrip.findOne({ scriptKey });
    if (existingScrip) {
      return res.status(400).json({
        success: false,
        message: "Script with this key already exists.",
      });
    }

    const newScrip = new Scrip({
      scriptName,
      price,
      percentageChange,
      percentageType,
      symbol,
      low,
      high,
      open,
      close,
      scriptToken,
      exchange,
      segment,
      scriptType,
      scriptKey,
    });

    await newScrip.save();

    return res.status(200).json({
      success: true,
      data: {
        message: "New script added successfully!",
      },
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports.get_all_script = async (req, res) => {
  try {
    const allScrips = await Scrip.find();
    return res.status(200).json({
      success: true,
      total: allScrips.length,
      data: allScrips,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports.search_script = async (req, res) => {
  const { scriptName } = req.query;
  try {
    // Validate scriptName query parameter
    if (!scriptName) {
      return res.status(400).json({
        success: false,
        message: "scriptName query parameter is required",
      });
    }

    const scrips = await Scrip.find(
      {
        $or: [
          { scriptName: { $regex: scriptName, $options: "i" } },
          { symbol: { $regex: scriptName, $options: "i" } },
        ],
      },
      { __v: 0, createdAt: 0, updatedAt: 0 }
    );

    return res.status(200).json({
      success: true,
      data: scrips,
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports.delete_scrips = async (req, res) => {
  try {
    const { scripIds } = req.body;

    if (!scripIds || !Array.isArray(scripIds) || scripIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: "scripIds is required and must be an array",
      });
    }

    await Scrip.deleteMany({ _id: { $in: scripIds } });

    return res.status(200).json({
      success: true,
      message: "Scrips deleted successfully",
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports.update_scrips = async (req, res) => {
  try {
    const {
      scriptName,
      symbol,
      exchange,
      segment,
      price,
      scriptId,
      scriptKey,
      scriptType,
    } = req.body;

    if (!scriptId) {
      return res.status(400).json({
        success: false,
        message: "scriptId is required",
      });
    }

    // Validate if the scrip exists before updating
    const prevScrip = await Scrip.findById(scriptId);
    if (!prevScrip) {
      return res.status(404).json({
        success: false,
        message: "Scrip not found",
      });
    }

    // Update the scrip using findByIdAndUpdate, which handles the operation atomically
    await Scrip.findByIdAndUpdate(scriptId, {
      scriptName: scriptName || prevScrip.scriptName,
      symbol: symbol || prevScrip.symbol,
      price: price || prevScrip.price,
      segment: segment || prevScrip.segment,
      exchange: exchange || prevScrip.exchange,
      scriptType: scriptType || prevScrip.scriptType,
      scriptKey: scriptKey || prevScrip.scriptKey,
    });

    return res.status(200).json({
      success: true,
      message: "Scrip updated successfully",
    });
  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
