const { TestSeries } = require("../models");
const { ADMIN_TEST_MODELS } = require("../utils/testHelpers");

async function updateSeriesCounts(seriesId, type) {
  if (!seriesId) return;
  const countMap = {
    listening: "totalListeningTests",
    reading: "totalReadingTests",
    writing: "totalWritingTests",
    full: "totalFullTests",
  };
  const field = countMap[type];
  if (!field) return;

  const Model = ADMIN_TEST_MODELS[type];
  const count = await Model.countDocuments({ seriesId, isPublished: true });
  await TestSeries.findOneAndUpdate({ seriesId }, { [field]: count });
}

module.exports = { updateSeriesCounts };
