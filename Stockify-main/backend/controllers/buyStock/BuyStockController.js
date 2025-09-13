module.exports.buy_stock = (req, res) => placeOrder(req, res, true);
module.exports.sell_stock = (req, res) => placeOrder(req, res, false);

const placeOrder = async (req, res, isBuyOrder) => {
  try {
    const {
      stockId,
      orderType,
      priceType,
      productType,
      qty,
      price,
      userId,
      stockPrice,
    } = req.body;

    let avgPrice = parseFloat(price);
    if (avgPrice % 5 !== 0) {
      return res.status(400).json({
        status: 400,
        message: "Price must be a multiple of 5",
      });
    }

    const user = await User.findOne({ _id: ObjectId(userId) });
    let leverage = 5;
    let margin = leverage * user.availableFunds;

    const scrip = await Scrip.findOne({ _id: stockId });
    avgPrice = avgPrice === 0 ? stockPrice : avgPrice;

    const userOrder = new Order({
      userId: userId,
      scripId: stockId,
      qty: qty,
      price: avgPrice,
      orderType: orderType,
      productType: productType,
      priceType: priceType,
      orderStatus:
        priceType.toLowerCase() === "market" ? "Executed" : "Pending",
      isAvgPrice: avgPrice >= stockPrice ? "Greater" : "Less",
    });
    const order = await userOrder.save();

    if (margin < avgPrice * qty) {
      await Order.findByIdAndUpdate(order._id, { orderStatus: "Rejected" });
      return res.status(400).json({
        status: 400,
        message: "Insufficient funds",
      });
    }

    await User.findByIdAndUpdate(userId, {
      availableFunds: user.availableFunds - (qty * avgPrice) / leverage,
    });

    const newPosition = new Position({
      userId: userId,
      qty: qty,
      posStatus: "Active",
      [isBuyOrder ? "buyOrderId" : "sellOrderId"]: order._id,
    });

    await newPosition.save();

    return res.status(200).json({
      success: true,
      data: {
        message: `${isBuyOrder ? "Buy" : "Sell"} order placed successfully!`,
      },
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      status: 500,
      message: err.message,
    });
  }
};
