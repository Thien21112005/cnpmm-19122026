function getHealth(_req, res) {
  return res.status(200).json({
    success: true,
    status: 'ok',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
}

module.exports = {
  getHealth,
};
